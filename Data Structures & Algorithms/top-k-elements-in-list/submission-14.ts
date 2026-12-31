class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>();
        const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []);
        const result: number[] = [];

        if(nums.length === 0 || k <= 0) return []

        for (let i = 0; i < nums.length; i++) {
            if (map.has(nums[i])) {
                map.set(nums[i], (map.get(nums[i]) ?? 0) + 1)
            } else {
                map.set(nums[i], 1)
            }
        }

        for (let [num, count] of map.entries()) {
            buckets[count].push(num)
        }

        for (let i = buckets.length - 1; i >= 0; i--) {
            for (let num of buckets[i]) {
                result.push(num);
                if (result.length === k) {
                    return result;
                }
            }
        }

        return result;
    }
}
