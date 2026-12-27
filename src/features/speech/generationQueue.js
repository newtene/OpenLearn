/**
 * Priority-ordered, deduplicating, cancellable serial generation queue.
 *
 * Guarantees:
 * - At most one task executes in the worker at a time.
 * - Foreground tasks (priority 0) always dequeue ahead of background prefetches (priority 1).
 * - Submitting a foreground task for a key already queued in the background promotes it.
 * - Submitting a task for a key already running deduplicates and shares the running promise.
 * - Queued tasks can be cancelled before execution without ever touching the worker.
 * - Running tasks receive a cooperative cancel callback (`onCancelRunning`) so the worker
 *   can discard stale output when generation completes.
 */
export const PRIORITY_FOREGROUND = 0
export const PRIORITY_BACKGROUND = 1

export function createAbortError(message = 'Generation cancelled') {
  const err = new Error(message)
  err.name = 'AbortError'
  return err
}

export function isAbortError(err) {
  return err?.name === 'AbortError'
}

export function createGenerationQueue({ execute, onCancelRunning = null } = {}) {
  if (typeof execute !== 'function') {
    throw new TypeError('createGenerationQueue requires an execute function')
  }

  let nextJobId = 1
  let active = null // { id, key, priority, payload, promise, resolve, reject, cancelled, handle }
  const waiting = [] // sorted by priority ASC, seq ASC (FIFO within priority)

  function sortWaiting() {
    waiting.sort((a, b) => (a.priority !== b.priority ? a.priority - b.priority : a.id - b.id))
  }

  function removeWaitingAt(idx) {
    const [job] = waiting.splice(idx, 1)
    return job
  }

  function drain() {
    if (active) return
    while (waiting.length > 0) {
      const job = waiting.shift()
      if (job.cancelled) continue

      active = job
      let runPromise
      try {
        runPromise = Promise.resolve(
          execute(job.payload, {
            jobId: job.id,
            key: job.key,
            priority: job.priority,
            isCancelled: () => job.cancelled,
            registerHandle: (handle) => {
              job.handle = handle
              if (job.cancelled && typeof onCancelRunning === 'function') {
                onCancelRunning(handle, job)
              }
            },
          })
        )
      } catch (err) {
        runPromise = Promise.reject(err)
      }

      runPromise.then(
        (result) => {
          if (active?.id === job.id) active = null
          if (job.cancelled) {
            job.reject(createAbortError())
          } else {
            job.resolve(result)
          }
          drain()
        },
        (err) => {
          if (active?.id === job.id) active = null
          if (job.cancelled && !isAbortError(err)) {
            job.reject(createAbortError())
          } else {
            job.reject(err)
          }
          drain()
        }
      )
      return
    }
  }

  function enqueue({ key, payload, priority = PRIORITY_BACKGROUND }) {
    // 1. Deduplicate against currently executing job
    if (active && active.key === key && !active.cancelled) {
      if (priority < active.priority) {
        active.priority = priority
      }
      return {
        jobId: active.id,
        promise: active.promise,
        deduped: true,
      }
    }

    // 2. Deduplicate / promote waiting job
    const existingIdx = waiting.findIndex((j) => j.key === key && !j.cancelled)
    if (existingIdx !== -1) {
      const existing = waiting[existingIdx]
      if (priority < existing.priority) {
        existing.priority = priority
        sortWaiting()
      }
      return {
        jobId: existing.id,
        promise: existing.promise,
        deduped: true,
      }
    }

    // 3. Create new job
    let resolve
    let reject
    const promise = new Promise((res, rej) => {
      resolve = res
      reject = rej
    })

    const job = {
      id: nextJobId++,
      key,
      payload,
      priority,
      promise,
      resolve,
      reject,
      cancelled: false,
      handle: null,
    }

    waiting.push(job)
    sortWaiting()
    drain()

    return {
      jobId: job.id,
      promise,
      deduped: false,
    }
  }

  function cancelJob(jobId) {
    const idx = waiting.findIndex((j) => j.id === jobId)
    if (idx !== -1) {
      const job = removeWaitingAt(idx)
      job.cancelled = true
      job.reject(createAbortError())
      return true
    }
    if (active && active.id === jobId && !active.cancelled) {
      active.cancelled = true
      if (active.handle && typeof onCancelRunning === 'function') {
        onCancelRunning(active.handle, active)
      }
      return true
    }
    return false
  }

  function cancelWhere(predicate) {
    let count = 0
    for (let i = waiting.length - 1; i >= 0; i -= 1) {
      const job = waiting[i]
      if (predicate(job)) {
        removeWaitingAt(i)
        job.cancelled = true
        job.reject(createAbortError())
        count += 1
      }
    }
    if (active && !active.cancelled && predicate(active)) {
      active.cancelled = true
      if (active.handle && typeof onCancelRunning === 'function') {
        onCancelRunning(active.handle, active)
      }
      count += 1
    }
    return count
  }

  function cancelBackground() {
    return cancelWhere((job) => job.priority >= PRIORITY_BACKGROUND)
  }

  function cancelAll() {
    return cancelWhere(() => true)
  }

  function getState() {
    return {
      activeKey: active && !active.cancelled ? active.key : null,
      activePriority: active && !active.cancelled ? active.priority : null,
      waitingKeys: waiting.map((j) => ({ key: j.key, priority: j.priority })),
      pendingCount: waiting.length + (active && !active.cancelled ? 1 : 0),
    }
  }

  return {
    enqueue,
    cancelJob,
    cancelWhere,
    cancelBackground,
    cancelAll,
    getState,
  }
}
