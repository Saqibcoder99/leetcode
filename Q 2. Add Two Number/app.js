
                        //Add   Two     Numbers
//Answer 2

var addTwoNumbers = function (l1, l2) {
    let arr1= l1.reverse().join("")
    let arr2=  l2.reverse().join("")
    let result = parseInt(arr1) + parseInt(arr2)
    return Array.from(String(result), Number).reverse()
};
addTwoNumbers([2, 4, 3], [5, 6, 4])


