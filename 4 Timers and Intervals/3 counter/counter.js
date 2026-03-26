let count = 10;
let int = setInterval(() => {
  if (count >= 0) {
  console.log(count);
  count--;
  } else {
    count = 10;
    clearInterval(int);
    
  }
  
}, 1000)