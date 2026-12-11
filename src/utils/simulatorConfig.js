export function createEmptyConfig(processCount = 0, resourceCount = 0) {
  return {
    totalResources: Array.from({ length: resourceCount }, () => ''),
    allocation: Array.from({ length: processCount }, () =>
      Array.from({ length: resourceCount }, () => '')
    ),
    request: Array.from({ length: processCount }, () =>
      Array.from({ length: resourceCount }, () => '')
    ),
    terminatedProcesses: [],
  }
}

export function createNoDeadlockSampleConfig() {
  return {
    totalResources: [3, 2, 2],
    allocation: [
      [1, 0, 1],
      [1, 1, 0],
      [0, 1, 0],
      [0, 0, 1],
    ],
    request: [
      [1, 0, 0],
      [0, 0, 1],
      [2, 1, 0],
      [0, 1, 0],
    ],
    terminatedProcesses: [],
  }
}

export function createDeadlockSampleConfig() {
  return {
    totalResources: [3, 2, 2],
    allocation: [
      [1, 0, 0],
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 1],
    ],
    request: [
      [1, 0, 0],
      [0, 0, 1],
      [2, 0, 1],
      [0, 1, 0],
    ],
    terminatedProcesses: [],
  }
}

export function getProcessLabel(index) {
  return `P${index + 1}`
}

export function getResourceLabel(index) {
  return `R${index + 1}`
}

export function toNumericValue(raw) {
  if (raw === '' || raw === null || raw === undefined) return 0
  const parsed = Number(raw)
  return Number.isNaN(parsed) ? NaN : parsed
}

export function addProcessToConfig(config) {
  const resourceCount = config.totalResources.length
  return {
    ...config,
    allocation: [
      ...config.allocation,
      Array.from({ length: resourceCount }, () => ''),
    ],
    request: [
      ...config.request,
      Array.from({ length: resourceCount }, () => ''),
    ],
  }
}

export function removeProcessFromConfig(config, processIndex) {
  if (config.allocation.length <= 1) return config
  return {
    ...config,
    allocation: config.allocation.filter((_, idx) => idx !== processIndex),
    request: config.request.filter((_, idx) => idx !== processIndex),
  }
}

export function addResourceToConfig(config) {
  return {
    totalResources: [...config.totalResources, 2],
    allocation: config.allocation.map((row) => [...row, 0]),
    request: config.request.map((row) => [...row, 0]),
  }
}

export function removeResourceFromConfig(config, resourceIndex) {
  if (config.totalResources.length <= 1) return config
  return {
    totalResources: config.totalResources.filter(
      (_, idx) => idx !== resourceIndex
    ),
    allocation: config.allocation.map((row) =>
      row.filter((_, idx) => idx !== resourceIndex)
    ),
    request: config.request.map((row) =>
      row.filter((_, idx) => idx !== resourceIndex)
    ),
  }
}

export function computeResourceVectors(config) {
  const resourceCount = config.totalResources.length
  const allocated = Array.from({ length: resourceCount }, (_, colIdx) =>
    config.allocation.reduce((sum, row) => {
      const val = toNumericValue(row[colIdx])
      return sum + (Number.isFinite(val) ? val : 0)
    }, 0)
  )

  const available = config.totalResources.map((rawTotal, colIdx) => {
    const total = toNumericValue(rawTotal)
    if (!Number.isFinite(total)) return NaN
    return total - allocated[colIdx]
  })

  return { allocated, available }
}

export function validateSimulatorConfig(config) {
  const errors = []
  const totalErrors = {}
  const allocationCellErrors = {}
  const requestCellErrors = {}
  const resourceOverallocated = {}

  const { allocated, available } = computeResourceVectors(config)

  config.totalResources.forEach((rawVal, j) => {
    const val = toNumericValue(rawVal)
    const rLabel = getResourceLabel(j)
    if (!Number.isFinite(val) || !Number.isInteger(val)) {
      totalErrors[j] = true
      errors.push(`Total instances for ${rLabel} must be a whole number.`)
    } else if (val < 0) {
      totalErrors[j] = true
      errors.push(`Total instances for ${rLabel} cannot be negative.`)
    }
  })

  config.allocation.forEach((row, i) => {
    const pLabel = getProcessLabel(i)
    row.forEach((rawVal, j) => {
      const val = toNumericValue(rawVal)
      const rLabel = getResourceLabel(j)
      if (!Number.isFinite(val) || !Number.isInteger(val)) {
        allocationCellErrors[`${i}-${j}`] = true
        errors.push(
          `Allocation for ${pLabel}, ${rLabel} must be a whole number.`
        )
      } else if (val < 0) {
        allocationCellErrors[`${i}-${j}`] = true
        errors.push(`Allocation for ${pLabel}, ${rLabel} cannot be negative.`)
      }
    })
  })

  config.request.forEach((row, i) => {
    const pLabel = getProcessLabel(i)
    row.forEach((rawVal, j) => {
      const val = toNumericValue(rawVal)
      const rLabel = getResourceLabel(j)
      if (!Number.isFinite(val) || !Number.isInteger(val)) {
        requestCellErrors[`${i}-${j}`] = true
        errors.push(`Request for ${pLabel}, ${rLabel} must be a whole number.`)
      } else if (val < 0) {
        requestCellErrors[`${i}-${j}`] = true
        errors.push(`Request for ${pLabel}, ${rLabel} cannot be negative.`)
      }
    })
  })

  config.totalResources.forEach((rawTotal, j) => {
    const total = toNumericValue(rawTotal)
    const rLabel = getResourceLabel(j)
    if (
      Number.isFinite(total) &&
      Number.isInteger(total) &&
      total >= 0 &&
      allocated[j] > total
    ) {
      resourceOverallocated[j] = true
      errors.push(
        `Allocated instances for ${rLabel} (${allocated[j]}) exceed total instances (${total}).`
      )
    }
  })

  return {
    isValid: errors.length === 0,
    errors,
    totalErrors,
    allocationCellErrors,
    requestCellErrors,
    resourceOverallocated,
    allocated,
    available,
  }
}
