/**
 * @param {number[]} nums
 * @return {number}
 */

var singleNumber = function(nums) {
    let result = 0;

    for (let i = 0; i < nums.length; i++) {
        result = result ^ nums[i];
    }

    return result;

};
// for optimal solution i uses the Bitwise XOR (^) operator which remove the duplicate elemenet by O(1) space complexity.