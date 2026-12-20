class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let map = new Map<number, number>();

        for (let i = 0; i <= nums.length - 1; i++) {
            if (map.has(nums[i])) {
                return true;
            } else {
                map.set(nums[i], i)
            }
        }
        return false
    }
}
