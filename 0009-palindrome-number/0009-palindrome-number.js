/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    let orginal =x;
    let reversed = 0;
    if (x<0){
        return false
    }else{
        while(x>0){
            digit = x % 10;
            reversed = reversed * 10 + digit 
            x = Math.floor(x / 10);
        }
    }
    if(orginal === reversed){
        return true
    }
    else{
        return false
    }
};
// space complexity =O(1);
// time complexity =	O(log₁₀ x)