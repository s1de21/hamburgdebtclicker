class ClickCounter {
    constructor() {
        this.clickButton = document.getElementById('clickButton');
        this.counterDisplay = document.getElementById('counterDisplay');
        this.isLoading = false;
        this.lastClickTime = 0;
        
        // URL
        this.apiUrl = 'counter.php';
        
        this.init();
    }
    
    init() {
        this.clickButton.addEventListener('click', (e) => this.handleClick(e));
        this.loadCurrentCount();
        
        // Häufigere Updates für "Live"-Gefühl - von 2s auf 500ms reduziert
        setInterval(() => this.loadCurrentCount(), 500);
        
        // Zusätzliche Updates bei Aktivität
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                this.loadCurrentCount();
            }
        });
    }
    
    async handleClick(e) {
        if (this.isLoading) return;
        
        // +1 Animation erstellen
        
        this.setLoading(true);
        
        try {
            // Klick an den Server senden
            const response = await fetch(this.apiUrl, {
                method: 'POST'
            });
            
            if (response.ok) {
                const data = await response.json();
                this.updateDisplay(data.totalClicks);
                
            } else {
                throw new Error('Server-Fehler');
            }
        } catch (error) {
            console.error('Fehler:', error);
            this.showStatus('Fehler beim Registrieren des Klicks', 'error');
        } finally {
            this.setLoading(false);
        }
    }
    
    
    async loadCurrentCount() {
        try {
            const response = await fetch(this.apiUrl, {
                method: 'GET',
                headers: {
                    'Cache-Control': 'no-cache',
                    'Pragma': 'no-cache'
                }
            });
            if (response.ok) {
                const data = await response.json();
                this.updateDisplay(data.totalClicks);
            }
        } catch (error) {
            console.error('Fehler beim Laden:', error);
        }
    }
    
    updateDisplay(count) {
        this.counterDisplay.textContent = count.toLocaleString('de-DE');
    }
    
    setLoading(loading) {
        this.isLoading = loading;
        this.clickButton.disabled = loading;
    }
    
    showStatus(message, type = 'info') {
        this.status.textContent = message;
        this.status.className = `status ${type}`;
    }
}

// App starten
document.addEventListener('DOMContentLoaded', () => {
    new ClickCounter();
});