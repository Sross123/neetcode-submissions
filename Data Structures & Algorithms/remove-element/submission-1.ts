class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums: number[], val: number): number {
        let k = 0;

        for(let i = 0; i <= nums.length - 1; i++){
            if(nums[i] === val){
                continue;
            }else{
                nums[k] = nums[i];
                k++;
            }
        }
        return k;
    }
}
