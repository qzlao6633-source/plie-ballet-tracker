import type { ClassRecord, ClassType, CommissionTier } from '../db/schema'

export interface CommissionResult {
  triggered: boolean
  excessCount: number
  totalBonus: number
  tierDetails: { tierName: string; amount: number }[]
}

export function calculateCommission(
  monthClasses: ClassRecord[],
  classTypes: ClassType[],
  tiers: CommissionTier[],
  bonusBaseCount: number,
): CommissionResult {
  // Filter eligible classes (participateInBonus)
  const eligibleClasses = monthClasses.filter((c) => {
    const ct = classTypes.find((t) => t.id === c.classTypeId)
    return ct?.participateInBonus ?? false
  })

  const totalEligible = eligibleClasses.length

  if (totalEligible <= bonusBaseCount || tiers.length === 0) {
    return { triggered: false, excessCount: 0, totalBonus: 0, tierDetails: [] }
  }

  const excessCount = totalEligible - bonusBaseCount
  let totalBonus = 0
  const tierDetails: { tierName: string; amount: number }[] = []

  // For each excess class, determine which tier it falls into
  for (let i = 0; i < excessCount; i++) {
    const classIndex = bonusBaseCount + i + 1 // 1-based class number (e.g. 61st class)

    for (const tier of tiers) {
      if (classIndex >= tier.minCount && classIndex < tier.maxCount) {
        const cls = eligibleClasses[i] // Use the i-th eligible class for rate mapping
        if (!cls) continue
        const rate = tier.rates[cls.classTypeId]
        if (!rate) continue

        let amount = 0
        if (rate.type === 'fixed') {
          amount = rate.value
        } else if (rate.type === 'percent') {
          amount = Math.round((cls.price * rate.value) / 100)
        }

        totalBonus += amount

        const existing = tierDetails.find((d) => d.tierName === tier.name)
        if (existing) {
          existing.amount += amount
        } else {
          tierDetails.push({ tierName: tier.name, amount })
        }
        break // class counted in this tier, move to next class
      }
    }
  }

  return {
    triggered: true,
    excessCount,
    totalBonus,
    tierDetails,
  }
}
