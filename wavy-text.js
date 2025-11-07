class WavyText {
    constructor(container) {
        this.container = container;
        this.items = container.querySelectorAll('.wavy-item');
        this.config = {
            baseOffsetFactor: 0.1,
            baseExtra: 0,
            baseAmplitude: 160,
            frequency: 35,
            progressScale: 6,
            phaseShiftDeg: -180
        };
        
        this.init();
        this.bindEvents();
    }
    
    init() {
        this.updatePositions(0);
    }
    
    bindEvents() {
        window.addEventListener('scroll', () => this.handleScroll());
        window.addEventListener('resize', () => this.handleScroll());
    }
    
    handleScroll() {
        const rect = this.container.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const progress = Math.max(0, Math.min(1, 
            (windowHeight - rect.top) / (windowHeight + rect.height)
        ));
        
        this.updatePositions(progress);
    }
    
    updatePositions(progress) {
        const windowWidth = window.innerWidth;
        const phase = this.config.progressScale * progress;
        
        this.items.forEach((item, index) => {
            const baseOffset = this.config.baseOffsetFactor * windowWidth + this.config.baseExtra;
            const amplitude = this.config.baseAmplitude;
            const angle = (this.config.frequency * index * Math.PI / 180) + 
                         phase + 
                         (this.config.phaseShiftDeg * Math.PI / 180);
            
            const x = baseOffset + amplitude * Math.cos(angle);
            item.style.transform = `translateX(${x}px)`;
        });
    }
}

function initWavyText() {
    const containers = document.querySelectorAll('.wavy-block');
    containers.forEach(container => {
        new WavyText(container);
    });
}

document.addEventListener('DOMContentLoaded', initWavyText);
