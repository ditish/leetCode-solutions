/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
   let result = nums[0];
   let maxProduct = nums[0];
   let minProduct = nums[0];
   for(let i =1;i<nums.length;i++){
    num= nums[i];
    if(num< 0){
        [maxProduct,minProduct]=[minProduct,maxProduct];
    }
    maxProduct = Math.max(num,maxProduct*num)
    minProduct =Math.min(num,minProduct*num)
    result = Math.max(result,maxProduct);
   }
   return result;
    
};
// (Kadane's Algorithm)
// We track two values:
// - maxProduct: Maximum product ending at the current index.
// - minProduct: Minimum product ending at the current index.