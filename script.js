
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.buttom');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const color = this.id;
            document.body.style.backgroundColor = color;
        });
    });
});
