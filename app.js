//onclick 
// +/-

const item = document.querySelectorAll(".item");
// console.log(item)

item.forEach((item) => {
    console.log(item);
    const content = item.querySelector(".content")
    const header = item.querySelector(".header")
    const btn = item.querySelector(".btn")
    // إضافة خاصية إظهار وإخفاء الإجابة عند الضغط على العنوان
    const toggle = item.querySelector('.toggle-answer');
    const answer = item.querySelector('.hidden-answer');
    if (toggle && answer) {
        toggle.addEventListener('click', function() {
            answer.style.display = (answer.style.display === 'block') ? 'none' : 'block';
        });
    }
});
