import {
  computeResourceVectors,
  getProcessLabel,
  getResourceLabel,
  toNumericValue,
  validateSimulatorConfig,
} from './simulatorConfig.js'

/**
 * Executes the standard multi-instance Deadlock Detection Algorithm.
 *
 * 1. Initialize Work = Available.
 * 2. Initialize Finish[i] = true if Allocation[i] is all zeros, else false.
 * 3. Find i with Finish[i] === false and Request[i] <= Work (element-wise).
 * 4. If found, Work = Work + Allocation[i], Finish[i] = true, repeat.
 * 5. Stop when no such i exists. Processes with Finish[i] === false are deadlocked.
 */
export function detectDeadlock(config) {
  const validation = validateSimulatorConfig(config)
  if (!validation.isValid) {
    return {
      valid: false,
      errors: validation.errors,
    }
  }

  const processCount = config.allocation.length
  const resourceCount = config.totalResources.length
  const resourceLabels = Array.from({ length: resourceCount }, (_, j) =>
    getResourceLabel(j)
  )

  const allocation = config.allocation.map((row) =>
    row.map((val) => toNumericValue(val))
  )
  const request = config.request.map((row) =>
    row.map((val) => toNumericValue(val))
  )
  const { available } = computeResourceVectors(config)

  const initialAvailable = [...available]
  const initialWork = [...available]
  let work = [...available]

  // Step 2: Finish[i] = true if process holds zero allocated resources, else false
  const terminatedSet = new Set(config.terminatedProcesses || [])
  const finish = allocation.map((row, index) =>
    terminatedSet.has(getProcessLabel(index)) || row.every((val) => val === 0)
  )
  const initialFinish = [...finish]

  const initiallyFinishedProcesses = []
  finish.forEach((isDone, idx) => {
    if (isDone) {
      initiallyFinishedProcesses.push(getProcessLabel(idx))
    }
  })

  const steps = []
  const executionSequence = []

  // Steps 3 & 4: Repeatedly find an unfinished process whose Request[i] <= Work
  let foundInPass = true
  while (foundInPass) {
    foundInPass = false

    for (let i = 0; i < processCount; i++) {
      if (finish[i]) continue

      const comparisons = resourceLabels.map((label, j) => ({
        resource: label,
        request: request[i][j],
        work: work[j],
        satisfied: request[i][j] <= work[j],
      }))

      const canFinish = comparisons.every((item) => item.satisfied)
      if (!canFinish) continue

      const workBefore = [...work]
      const released = [...allocation[i]]
      const nextWork = work.map((w, j) => w + released[j])

      work = nextWork
      finish[i] = true
      foundInPass = true

      const processLabel = getProcessLabel(i)
      executionSequence.push(processLabel)

      steps.push({
        stepNumber: steps.length + 1,
        processIndex: i,
        processLabel,
        requestVector: [...request[i]],
        workBefore,
        comparisons,
        releasedAllocation: released,
        workAfter: [...work],
        finishAfter: [...finish],
      })

      break
    }
  }

  // Step 6: Identify any processes with Finish[i] === false
  const deadlockedIndices = []
  const deadlockedDetails = []

  finish.forEach((isDone, i) => {
    if (!isDone) {
      deadlockedIndices.push(i)
      deadlockedDetails.push({
        processIndex: i,
        processLabel: getProcessLabel(i),
        requestVector: [...request[i]],
        allocationVector: [...allocation[i]],
        comparisons: resourceLabels.map((label, j) => ({
          resource: label,
          request: request[i][j],
          work: work[j],
          satisfied: request[i][j] <= work[j],
        })),
      })
    }
  })

  const deadlockedProcesses = deadlockedIndices.map(getProcessLabel)
  const isDeadlocked = deadlockedProcesses.length > 0

  return {
    valid: true,
    processCount,
    resourceCount,
    resourceLabels,
    initialAvailable,
    initialWork,
    initialFinish,
    initiallyFinishedProcesses,
    terminatedProcesses: [...terminatedSet],
    steps,
    executionSequence,
    finalWork: [...work],
    finalFinish: [...finish],
    deadlockedProcesses,
    deadlockedDetails,
    isDeadlocked,
  }
}
