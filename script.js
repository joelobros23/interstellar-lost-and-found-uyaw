document.addEventListener('DOMContentLoaded', () => {
    const registryForm = document.getElementById('registration-form');
    const registryList = document.getElementById('registry-list');
    const scanButton = document.getElementById('scan-btn');
    const statusConsole = document.getElementById('status-console');
    const statsCounter = document.getElementById('stats-counter');

    let lostItems = JSON.parse(localStorage.getItem('cosmic_registry')) || [
        { id: 1, name: 'Quantum Chronometer', type: 'Artifact', location: 'Event Horizon - Cygnus X-1', status: 'Spaghettified' },
        { id: 2, name: 'Nebula-Class Engine', type: 'Machinery', location: 'Wormhole Alpha-9', status: 'Drifting' },
        { id: 3, name: 'Encoded DNA Strand', type: 'Biological', location: 'Interstellar Void', status: 'Stabilizing' }
    ];

    const anomalyTypes = [
        'Singularity reached',
        'Temporal displacement detected',
        'Gravitational lensing occurring',
        'Hawking radiation leak',
        'Void signal acquired',
        'Sub-atomic fragmentation'
    ];

    const init = () => {
        renderRegistry();
        updateStats();
        logStatus('System initialized. Connection to Deep Space Network established.');
    };

    const logStatus = (message) => {
        const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const logEntry = document.createElement('div');
        logEntry.innerHTML = `<span style="color: #00ff41;">[${timestamp}]</span> ${message}`;
        statusConsole.prepend(logEntry);
        if (statusConsole.childNodes.length > 10) statusConsole.lastChild.remove();
    };

    const updateStats = () => {
        if (statsCounter) {
            statsCounter.innerText = `Active Logs: ${lostItems.length} | Recovery Rate: ${Math.floor(Math.random() * 15) + 5}%`;
        }
    };

    const renderRegistry = () => {
        registryList.innerHTML = '';
        lostItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'item-card';
            card.style.border = '1px solid #333';
            card.style.padding = '15px';
            card.style.marginBottom = '10px';
            card.style.background = 'rgba(10, 10, 15, 0.8)';
            card.style.borderRadius = '4px';
            
            card.innerHTML = `
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <strong>${item.name.toUpperCase()}</strong>
                    <span class="status-tag" style="font-size: 0.7rem; padding: 2px 6px; background: #222; border: 1px solid #444;">${item.status}</span>
                </div>
                <div style="font-size: 0.8rem; color: #888; margin-top: 5px;">
                    TYPE: ${item.type} | LAST SEEN: ${item.location}
                </div>
                <button onclick="recoverItem(${item.id})" style="margin-top: 10px; background: transparent; border: 1px solid #00f3ff; color: #00f3ff; cursor: pointer; font-family: monospace;">INITIATE RECOVERY</button>
            `;
            registryList.appendChild(card);
        });
        localStorage.setItem('cosmic_registry', JSON.stringify(lostItems));
        updateStats();
    };

    registryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newItem = {
            id: Date.now(),
            name: document.getElementById('item-name').value,
            type: document.getElementById('item-type').value,
            location: document.getElementById('disappearance-loc').value,
            status: 'Searching'
        };

        lostItems.unshift(newItem);
        logStatus(`New registry entry: ${newItem.name} lost near ${newItem.location}`);
        renderRegistry();
        registryForm.reset();
        
        // Visual feedback for submission
        const submitBtn = registryForm.querySelector('button');
        submitBtn.innerText = 'TRANSMITTING...';
        setTimeout(() => {
            submitBtn.innerText = 'LOG ANOMALY';
        }, 1000);
    });

    scanButton.addEventListener('click', () => {
        scanButton.disabled = true;
        scanButton.innerText = 'SCANNING SECTOR...';
        logStatus('Broadcasting wide-band resonance sonar...');

        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            if (progress % 30 === 0) {
                logStatus(anomalyTypes[Math.floor(Math.random() * anomalyTypes.length)]);
            }
            if (progress >= 100) {
                clearInterval(interval);
                scanButton.disabled = false;
                scanButton.innerText = 'SCAN FOR ANOMALIES';
                processScanResults();
            }
        }, 200);
    });

    const processScanResults = () => {
        if (lostItems.length > 0) {
            const randomIndex = Math.floor(Math.random() * lostItems.length);
            const statuses = ['Signal Weak', 'Relocated', 'Quantized', 'Recoverable', 'Stable'];
            lostItems[randomIndex].status = statuses[Math.floor(Math.random() * statuses.length)];
            logStatus(`Update: ${lostItems[randomIndex].name} state changed to ${lostItems[randomIndex].status}`);
            renderRegistry();
        }
    };

    window.recoverItem = (id) => {
        const item = lostItems.find(i => i.id === id);
        logStatus(`Attempting drone retrieval for ${item.name}...`);
        
        const success = Math.random() > 0.7;
        setTimeout(() => {
            if (success) {
                logStatus(`SUCCESS: ${item.name} retrieved from the void.`);
                lostItems = lostItems.filter(i => i.id !== id);
                renderRegistry();
            } else {
                logStatus(`FAILURE: Retrieval drone lost in ${item.location}.`);
                item.status = 'Unreachable';
                renderRegistry();
            }
        }, 1500);
    };

    // Ambient console updates
    setInterval(() => {
        if (Math.random() > 0.8) {
            logStatus(`Background noise: ${Math.random().toString(36).substring(7).toUpperCase()} signal detected.`);
        }
    }, 8000);

    init();
});