// 匿名函式
var sum = function (a, b) {
    return a + b
};

//alert(sum(10, 20));
//window.alert(sum(10, 20));


// 自定義function
// 將資料存於Console, Log紀錄
// Chrome 瀏覽器 f12 Console
function greet() {
    const name = document.getElementById("userName").value;
    console.log(name);
} // 結尾沒有分號:


//標準function製作
function greetUser() {
    const name = document.getElementById("userName").value;
    document.getElementById("resultUser").textContent = name + ", 安安您好！";
}

//模組化function
function getUserName() {
    const name = document.getElementById("userName").value;
    // ....
    // ....
    // ....
    // ....
    // 呼叫執行事件函式
    showMessage(name);
}

function showMessage(name) {
    document.getElementById("resultUser").textContent = name + ", 安安您好！";
}