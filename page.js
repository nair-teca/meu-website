const skillsLink = document.querySelector('a[href="#skills"]');
        const skillCircles = document.querySelectorAll('.skill-circle');

        skillsLink.addEventListener('click', (e) => {
            e.preventDefault(); // previne scroll automático (opcional)
            
            // Adiciona a classe 'active'
            skillCircles.forEach(circle => circle.classList.add('active'));
            
            // Remove após 5 segundos
            setTimeout(() => {
            skillCircles.forEach(circle => circle.classList.remove('active'));
            }, 5000);

            // Opcional: faz scroll até a secção
            document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' });
});






