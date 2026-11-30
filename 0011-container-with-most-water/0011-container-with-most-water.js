/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {
    let left = 0
    let right = height.length-1

    let maxwater=0
    while(left<right){
let width = right -left
let minheight= Math.min(height[left],height[right])
let area=width*minheight
 maxwater=Math.max(maxwater,area)
if(height[left]<height[right]){
    left++
}else{
    right--
}
    }
    return maxwater
};
## Complexity Analysis

| Complexity | Value | Reason |
|---|---|---|
| Time Complexity | O(n) | Each pointer moves at most n times. |
| Space Complexity | O(1) | Only a few variables are used; no extra data structures are needed. |
