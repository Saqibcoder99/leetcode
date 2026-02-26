Array.prototype.last = function() {
    let array=this;
    if(array.length===0){
        return -1;
    }
    return array[array.length-1]
};

  const arr = [0,1,undefined];
 console.log(arr.last()) // 3
 