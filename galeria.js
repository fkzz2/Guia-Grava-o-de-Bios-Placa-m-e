/* Script para exibição de imagens em modal (lightbox) na galeria */

(function () {
    // Criar o modal HTML dinamicamente
    const modal = document.createElement('div');
    modal.id = 'imageModal';
    modal.style.cssText = `
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 1000;
        justify-content: center;
        align-items: center;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
        animation: zoomIn 0.3s ease;
    `;
    
    const modalImg = document.createElement('img');
    modalImg.style.cssText = `
        width: 100%;
        height: auto;
        border-radius: 8px;
    `;
    
    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `
        position: absolute;
        top: -30px;
        right: 0;
        font-size: 40px;
        color: white;
        cursor: pointer;
        transition: color 0.3s ease;
    `;
    closeBtn.onmouseover = function() { this.style.color = '#4ea8ff'; };
    closeBtn.onmouseout = function() { this.style.color = 'white'; };
    
    modalContent.appendChild(modalImg);
    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Adicionar estilos de animação
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes zoomIn {
            from {
                transform: scale(0.8);
                opacity: 0;
            }
            to {
                transform: scale(1);
                opacity: 1;
            }
        }
        
        #imageModal.show {
            display: flex !important;
        }
    `;
    document.head.appendChild(style);
    
    // Adicionar listeners nas imagens
    const images = document.querySelectorAll('body.galeria .grid img');
    images.forEach(img => {
        img.addEventListener('click', function() {
            modalImg.src = this.src;
            modalImg.alt = this.alt;
            modal.classList.add('show');
        });
    });
    
    // Fechar modal
    closeBtn.addEventListener('click', function() {
        modal.classList.remove('show');
    });
    
    // Fechar ao clicar fora da imagem
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
    
    // Fechar com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
        }
    });
})();
