/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function(nums) {
    let j =0
    for(i=0;i<nums.length;i++){
        if(nums[i]!== 0){
            [nums[i],nums[j]]=[nums[j],nums[i]]
            j++
        }
    }

    
};
// Complexity	
// Time Complexity	O(n)	We traverse the array only once.
// Space Complexity	O(1)	We use only two pointers and modify the original array