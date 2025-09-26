// Global Variables
let currentModule = 'dashboard';
let predictionChart = null;
let comparisonChart = null;
let peaksChart = null;
let timeSeriesChart = null;
let addedDevices = []; // Store devices added through AI chat

// Sample Data
const sampleData = {
    prediction: {
        week: {
            labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
            actual: [42, 38, 45, 41, 39, 33, 35],
            predicted: [44, 40, 47, 43, 41, 35, 37]
        },
        month: {
            labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
            actual: [285, 302, 298, 315],
            predicted: [290, 305, 310, 320]
        }
    },
    comparison: {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        real: [1200, 1150, 1300, 1247, 1180, 1220],
        estimated: [1250, 1200, 1280, 1300, 1220, 1280]
    },
    peaks: {
        labels: ['6AM', '9AM', '12PM', '3PM', '6PM', '9PM', '12AM'],
        data: [1.2, 2.8, 3.2, 2.1, 2.9, 1.8, 0.9]
    },
    timeSeries: {
        labels: [
            'Ene 2024', 'Feb 2024', 'Mar 2024', 'Abr 2024', 'May 2024', 'Jun 2024',
            'Jul 2024', 'Ago 2024', 'Sep 2024', 'Oct 2024', 'Nov 2024', 'Dic 2024'
        ],
        historical: [1450, 1380, 1520, 1290, 1380, 1150, 1480, 1310, 1420, null, null, null],
        predicted: [null, null, null, null, null, null, null, null, 1420, 1180, 1250, 1380],
        confidence: {
            upper: [null, null, null, null, null, null, null, null, 1420, 1280, 1350, 1480],
            lower: [null, null, null, null, null, null, null, null, 1420, 1080, 1150, 1280]
        },
        factors: {
            temperature: [32, 30, 25, 20, 18, 15, 14, 16, 22, 26, 28, 31],
            seasonality: [1.25, 1.15, 1.05, 0.95, 0.85, 0.80, 0.85, 0.90, 1.05, 1.15, 1.20, 1.30],
            efficiency: [7.5, 7.6, 7.8, 8.0, 8.1, 8.3, 8.2, 8.1, 8.2, 8.4, 8.3, 8.1],
            events: [
                'Pico verano', 'Calor extremo', 'Otoño caluroso', 'Clima templado',
                'Frío moderado', 'Invierno', 'Pico frío', 'Calefacción alta',
                'Primavera', 'Clima templado', 'Pre-verano', 'Verano intenso'
            ]
        }
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupNavigation();
    setupCharts();
    setupChatbot();
    setupInventory();
    setupRecommendations();
}

// Navigation Setup
function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetModule = button.getAttribute('data-module');
            switchModule(targetModule);

            // Update active button
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
}

// Module Switching
function switchModule(moduleName) {
    // Hide all modules
    document.querySelectorAll('.module').forEach(module => {
        module.classList.remove('active');
    });

    // Show target module
    const targetModule = document.getElementById(moduleName);
    if (targetModule) {
        targetModule.classList.add('active');
        currentModule = moduleName;

        // Initialize module-specific functionality
        if (moduleName === 'dashboard') {
            initializeDashboard();
        }
    }
}

// Dashboard Initialization
function initializeDashboard() {
    if (!predictionChart) {
        setupCharts();
    }
}

// Charts Setup
function setupCharts() {
    setupTimeSeriesChart();
    setupPredictionChart();
    setupComparisonChart();
    setupPeaksChart();
    setupChartControls();
}

// Time Series Chart
function setupTimeSeriesChart() {
    const ctx = document.getElementById('timeSeriesChart');
    if (!ctx) return;

    timeSeriesChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: sampleData.timeSeries.labels,
            datasets: [
                {
                    label: 'Consumo Histórico',
                    data: sampleData.timeSeries.historical,
                    borderColor: '#2E8B57',
                    backgroundColor: 'rgba(46, 139, 87, 0.1)',
                    borderWidth: 2.5,
                    fill: false,
                    tension: 0.1,
                    pointRadius: 4,
                    pointBackgroundColor: '#2E8B57',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 6
                },
                {
                    label: 'Predicción',
                    data: sampleData.timeSeries.predicted,
                    borderColor: '#FF8C00',
                    backgroundColor: 'rgba(255, 140, 0, 0.1)',
                    borderWidth: 2.5,
                    borderDash: [8, 5],
                    fill: false,
                    tension: 0.2,
                    pointRadius: 4,
                    pointBackgroundColor: '#FF8C00',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 6
                },
                {
                    label: 'Límite Superior (95%)',
                    data: sampleData.timeSeries.confidence.upper,
                    borderColor: 'rgba(255, 140, 0, 0.3)',
                    backgroundColor: 'rgba(255, 140, 0, 0.05)',
                    borderWidth: 1,
                    fill: '+1',
                    tension: 0.4,
                    pointRadius: 0
                },
                {
                    label: 'Límite Inferior (95%)',
                    data: sampleData.timeSeries.confidence.lower,
                    borderColor: 'rgba(255, 140, 0, 0.3)',
                    backgroundColor: 'rgba(255, 140, 0, 0.05)',
                    borderWidth: 1,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        filter: (legendItem) => {
                            return !legendItem.text.includes('Límite');
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        title: function(context) {
                            return context[0].label;
                        },
                        label: function(context) {
                            const label = context.dataset.label;
                            const value = context.raw;
                            if (value === null) return null;

                            const temp = sampleData.timeSeries.factors.temperature[context.dataIndex];
                            const efficiency = sampleData.timeSeries.factors.efficiency[context.dataIndex];
                            const event = sampleData.timeSeries.factors.events[context.dataIndex];

                            if (label.includes('Histórico')) {
                                const result = [
                                    `📊 ${label}: ${value} kWh`,
                                    `🌡️ Temperatura: ${temp}°C`,
                                    `⚡ Eficiencia: ${efficiency}/10`
                                ];
                                if (event) result.push(`📝 ${event}`);
                                return result;
                            } else if (label.includes('Predicción')) {
                                return [
                                    `🔮 ${label}: ${value} kWh`,
                                    `🌡️ Temperatura: ${temp}°C`,
                                    `⚡ Eficiencia: ${efficiency}/10`,
                                    `📝 ${event}`
                                ];
                            }
                            return `${label}: ${value} kWh`;
                        },
                        afterBody: function(context) {
                            const index = context[0].dataIndex;
                            if (index >= 9) { // Future months (Oct, Nov, Dec)
                                return [
                                    '',
                                    '💡 Factores de predicción:',
                                    `📊 Estacionalidad: ${(sampleData.timeSeries.factors.seasonality[index] * 100).toFixed(0)}%`,
                                    `🎯 Confianza: ${85 - (index - 9) * 5}%`
                                ];
                            }
                            return [];
                        }
                    }
                }
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Período',
                        font: { weight: 'bold' }
                    },
                    grid: {
                        display: true,
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                y: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Consumo (kWh)',
                        font: { weight: 'bold' }
                    },
                    grid: {
                        display: true,
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    beginAtZero: false
                }
            },
            elements: {
                point: {
                    hoverRadius: 8
                }
            }
        }
    });
}

// Prediction Chart
function setupPredictionChart() {
    const ctx = document.getElementById('predictionChart');
    if (!ctx) return;

    predictionChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: sampleData.prediction.week.labels,
            datasets: [
                {
                    label: 'Consumo Real',
                    data: sampleData.prediction.week.actual,
                    borderColor: '#2E8B57',
                    backgroundColor: 'rgba(46, 139, 87, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Predicción',
                    data: sampleData.prediction.week.predicted,
                    borderColor: '#FF8C00',
                    backgroundColor: 'rgba(255, 140, 0, 0.1)',
                    borderWidth: 3,
                    borderDash: [5, 5],
                    fill: false,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                }
            },
            scales: {
                x: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Período'
                    }
                },
                y: {
                    display: true,
                    title: {
                        display: true,
                        text: 'Consumo (kWh)'
                    }
                }
            }
        }
    });
}

// Comparison Chart
function setupComparisonChart() {
    const ctx = document.getElementById('comparisonChart');
    if (!ctx) return;

    comparisonChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sampleData.comparison.labels,
            datasets: [
                {
                    label: 'Consumo Real',
                    data: sampleData.comparison.real,
                    backgroundColor: 'rgba(255, 140, 0, 0.8)',
                    borderColor: '#FF8C00',
                    borderWidth: 1
                },
                {
                    label: 'Estimado IA',
                    data: sampleData.comparison.estimated,
                    backgroundColor: 'rgba(46, 139, 87, 0.8)',
                    borderColor: '#2E8B57',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Consumo (kWh)'
                    }
                }
            }
        }
    });
}

// Peaks Chart
function setupPeaksChart() {
    const ctx = document.getElementById('peaksChart');
    if (!ctx) return;

    peaksChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: sampleData.peaks.labels,
            datasets: [{
                label: 'Picos de Consumo',
                data: sampleData.peaks.data,
                borderColor: '#FF8C00',
                backgroundColor: 'rgba(255, 140, 0, 0.2)',
                borderWidth: 2,
                pointBackgroundColor: '#FF8C00',
                pointBorderColor: '#ffffff',
                pointHoverBackgroundColor: '#ffffff',
                pointHoverBorderColor: '#FF8C00'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            elements: {
                line: {
                    borderWidth: 3
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                r: {
                    angleLines: {
                        display: false
                    },
                    suggestedMin: 0,
                    suggestedMax: 4
                }
            }
        }
    });
}

// Chart Controls
function setupChartControls() {
    const chartButtons = document.querySelectorAll('.chart-btn');

    chartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const period = button.getAttribute('data-period');
            const container = button.closest('.chart-card');
            const buttons = container.querySelectorAll('.chart-btn');

            // Update active button
            buttons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Update chart data
            updatePredictionChart(period);
        });
    });
}

// Update Prediction Chart
function updatePredictionChart(period) {
    if (!predictionChart) return;

    const data = sampleData.prediction[period];
    predictionChart.data.labels = data.labels;
    predictionChart.data.datasets[0].data = data.actual;
    predictionChart.data.datasets[1].data = data.predicted;
    predictionChart.update();
}

// Chatbot Setup
function setupChatbot() {
    const sendBtn = document.getElementById('sendBtn');
    const chatInput = document.getElementById('chatInput');
    const photoUpload = document.getElementById('photoUpload');

    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    if (photoUpload) {
        photoUpload.addEventListener('change', handlePhotoUpload);
    }
}

// Send Chat Message
function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();

    if (!message) return;

    addMessage(message, 'user');
    chatInput.value = '';

    // Simulate AI response
    setTimeout(() => {
        const response = generateAIResponse(message);
        addMessage(response, 'bot');
    }, 1000);
}

// Add Message to Chat
function addMessage(message, sender, imageData = null) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;

    const avatar = sender === 'bot' ? '🤖' : '👤';

    let content = '';
    if (imageData) {
        content = `
            <div class="message-image">
                <img src="${imageData.url}" alt="${imageData.name}" onclick="openImageModal('${imageData.url}', '${imageData.name}')" />
                <p class="image-caption">📷 ${imageData.name} (${imageData.size})</p>
            </div>
        `;
    } else {
        content = `<p>${message}</p>`;
    }

    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">
            ${content}
        </div>
    `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Generate AI Response
function generateAIResponse(message) {
    const lowerMessage = message.toLowerCase();

    // Check for device confirmation and schedule patterns
    if (isConfirmingDevice(lowerMessage)) {
        return handleDeviceConfirmation(message);
    }

    // Check for schedule information
    if (containsScheduleInfo(lowerMessage)) {
        return handleScheduleInfo(message);
    }

    // Check for post-device actions
    if (lowerMessage.includes('agregar otro') || lowerMessage.includes('otro dispositivo')) {
        return '📱 ¡Perfecto! Para agregar otro dispositivo puedes:\n\n• 📷 Subir una foto del dispositivo\n• 💬 Decirme la marca y modelo\n• 🔍 Describir el tipo de dispositivo\n\n¿Qué prefieres hacer?';
    }

    if (lowerMessage.includes('recomendaciones') || lowerMessage.includes('optimizar')) {
        return generateOptimizationRecommendations();
    }

    if (lowerMessage.includes('inventario') || lowerMessage.includes('ir al inventario')) {
        return '📊 Te dirijo al inventario donde podrás ver todos tus dispositivos registrados. Los dispositivos agregados por IA aparecen marcados con 🤖.\n\n¿Te gustaría que te cambie a la sección de inventario?';
    }

    if (lowerMessage.includes('dashboard') || lowerMessage.includes('impacto')) {
        return '📈 El nuevo dispositivo ya está integrado en tu dashboard y afectará las predicciones de consumo. Podrás ver el impacto en:\n\n• 📊 Gráficos de consumo actualizados\n• 💰 Costos recalculados\n• ⚡ Nuevos picos de consumo\n\n¿Quieres que te lleve al dashboard?';
    }

    // Original device queries
    const responses = {
        'aire acondicionado': '🌬️ Perfecto! Para agregar tu aire acondicionado necesito algunos datos: ¿Cuál es la marca y modelo? ¿Cuántas horas al día lo usas aproximadamente?',
        'lavadora': '🧺 Excelente! Para registrar tu lavadora: ¿Podrías decirme la marca, modelo y cuántas veces por semana la usas?',
        'microondas': '🍽️ ¡Genial! Para tu microondas necesito: marca, modelo, potencia (si la conoces) y horarios típicos de uso.',
        'tv': '📺 Para agregar tu TV al inventario: ¿Es Smart TV? ¿Marca y modelo? ¿Cuántas horas al día está encendida?',
        'default': '🤖 Entiendo que quieres agregar un dispositivo. Puedes subirme una foto para que lo identifique automáticamente, o dime la marca y modelo y te ayudo a encontrar su consumo energético.'
    };

    for (const key in responses) {
        if (lowerMessage.includes(key)) {
            return responses[key];
        }
    }

    return responses.default;
}

// Check if user is confirming device identification
function isConfirmingDevice(message) {
    const confirmationWords = ['sí', 'si', 'correcto', 'exacto', 'perfecto', 'está bien', 'ok', 'vale', 'confirmo', 'afirmativo'];
    return confirmationWords.some(word => message.includes(word));
}

// Check if message contains schedule information
function containsScheduleInfo(message) {
    const schedulePatterns = [
        /\d{1,2}:\d{2}/g, // Time format like 14:30
        /\d{1,2}\s*(am|pm)/gi, // Time format like 2pm
        /\d{1,2}\s*-\s*\d{1,2}/g, // Range like 8-18
        /(mañana|tarde|noche|madrugada)/gi,
        /(lunes|martes|miércoles|jueves|viernes|sábado|domingo)/gi,
        /(24\/7|todo el día|siempre)/gi,
        /horas/gi
    ];

    return schedulePatterns.some(pattern => pattern.test(message));
}

// Handle device confirmation
function handleDeviceConfirmation(message) {
    const lowerMessage = message.toLowerCase();

    if (containsScheduleInfo(lowerMessage)) {
        return handleScheduleInfo(message);
    }

    return '✅ ¡Perfecto! Ahora necesito saber los horarios de uso. ¿Podrías decirme cuándo utilizas más este dispositivo? Por ejemplo: "de 8:00 a 18:00" o "principalmente por las tardes".';
}

// Handle schedule information
function handleScheduleInfo(message) {
    const scheduleInfo = extractScheduleInfo(message);

    // Add device to the addedDevices array
    addDeviceToInventory(scheduleInfo);

    return `📝 ¡Excelente! He registrado la siguiente información:

**Dispositivo:** ${scheduleInfo.device}
**Consumo:** ${scheduleInfo.consumption}
**Horarios:** ${scheduleInfo.schedule}
**Consumo diario estimado:** ${scheduleInfo.dailyConsumption}

🎯 **Próximos pasos:**
• ✅ Dispositivo agregado al inventario
• 📊 Integrado en análisis de consumo
• 💡 Recomendaciones de optimización disponibles

🚀 **Opciones disponibles:**
• 📱 "Agregar otro dispositivo"
• 💡 "Ver recomendaciones"
• 📊 "Ir al inventario"
• 📈 "Ver impacto en dashboard"

¿Qué te gustaría hacer ahora?`;
}

// Add device to inventory simulation
function addDeviceToInventory(deviceInfo) {
    const newDevice = {
        id: Date.now(),
        name: deviceInfo.device.split(' ')[0], // First word (e.g., "Refrigerador")
        model: deviceInfo.device,
        realWatts: deviceInfo.consumption.split('-')[0] + 'W', // Lower bound
        estimatedWatts: deviceInfo.consumption.split('-')[1] + 'W', // Upper bound
        schedule: deviceInfo.schedule,
        category: getDeviceCategory(deviceInfo.device),
        icon: getDeviceIcon(deviceInfo.device),
        addedBy: 'IA',
        timestamp: new Date().toLocaleString()
    };

    addedDevices.push(newDevice);

    // Show notification in UI
    showDeviceAddedNotification(newDevice);
}

// Get device category based on device name
function getDeviceCategory(deviceName) {
    const categories = {
        'refrigerador': 'kitchen',
        'tv': 'entertainment',
        'lavadora': 'laundry',
        'aire acondicionado': 'climate',
        'microondas': 'kitchen',
        'laptop': 'office',
        'computadora': 'office'
    };

    const lowerDevice = deviceName.toLowerCase();
    for (const [key, category] of Object.entries(categories)) {
        if (lowerDevice.includes(key)) {
            return category;
        }
    }
    return 'other';
}

// Get device icon based on device name
function getDeviceIcon(deviceName) {
    const icons = {
        'refrigerador': '❄️',
        'tv': '📺',
        'lavadora': '🧺',
        'aire acondicionado': '❄️',
        'microondas': '🍽️',
        'laptop': '💻',
        'computadora': '💻'
    };

    const lowerDevice = deviceName.toLowerCase();
    for (const [key, icon] of Object.entries(icons)) {
        if (lowerDevice.includes(key)) {
            return icon;
        }
    }
    return '⚡';
}

// Show device added notification
function showDeviceAddedNotification(device) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'device-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${device.icon}</span>
            <div class="notification-text">
                <strong>Dispositivo agregado</strong>
                <p>${device.name} - ${device.model}</p>
            </div>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;

    // Add to body
    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Generate optimization recommendations
function generateOptimizationRecommendations() {
    const recommendations = [
        '💡 **Recomendaciones para tu refrigerador:**\n\n• 🌡️ Mantén la temperatura entre 3-4°C (refrigerador) y -18°C (congelador)\n• 🚪 Evita abrir la puerta frecuentemente\n• 🧹 Limpia las bobinas traseras cada 6 meses\n• 📊 **Ahorro potencial:** 15-20% (S/ 8-12/mes)',

        '⚡ **Tips de eficiencia energética:**\n\n• 🕐 Programa los electrodomésticos en horarios valle (23:00-7:00)\n• 🔌 Desconecta dispositivos en standby\n• 💡 Cambia a luces LED si no lo has hecho\n• 📊 **Ahorro combinado:** 25-30% (S/ 35-45/mes)',

        '🏠 **Optimización del hogar:**\n\n• ❄️ Usa el aire acondicionado a 24°C en lugar de 20°C\n• 🪟 Mejora el aislamiento de ventanas\n• ⏰ Considera un timer para calentador de agua\n• 📊 **Impacto:** Hasta 40% menos consumo'
    ];

    return recommendations[Math.floor(Math.random() * recommendations.length)];
}

// Extract schedule information from message
function extractScheduleInfo(message) {
    // This is a simplified extraction - in a real app, you'd use more sophisticated NLP
    const device = "Refrigerador Samsung RT32K5070S8";
    const consumption = "180-200W";

    let schedule = "Detectado automáticamente";
    let dailyConsumption = "4.3-4.8 kWh";

    // Try to extract schedule patterns
    const timePattern = /\d{1,2}:\d{2}/g;
    const rangePattern = /\d{1,2}\s*-\s*\d{1,2}/g;

    if (timePattern.test(message)) {
        const times = message.match(timePattern);
        schedule = `${times[0]} - ${times[1] || times[0]}`;
    } else if (rangePattern.test(message)) {
        const range = message.match(rangePattern)[0];
        schedule = `${range}:00 horas`;
    } else if (message.toLowerCase().includes('24/7') || message.toLowerCase().includes('siempre')) {
        schedule = "24/7 (Siempre conectado)";
        dailyConsumption = "4.3-4.8 kWh";
    } else if (message.toLowerCase().includes('mañana')) {
        schedule = "Principalmente mañanas (6:00-12:00)";
        dailyConsumption = "1.1-1.2 kWh";
    } else if (message.toLowerCase().includes('tarde')) {
        schedule = "Principalmente tardes (12:00-20:00)";
        dailyConsumption = "1.4-1.6 kWh";
    } else if (message.toLowerCase().includes('noche')) {
        schedule = "Principalmente noches (20:00-6:00)";
        dailyConsumption = "1.8-2.0 kWh";
    }

    return {
        device,
        consumption,
        schedule,
        dailyConsumption
    };
}

// Handle Photo Upload
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            addMessage('❌ Por favor, sube solo archivos de imagen (PNG, JPG, etc.)', 'bot');
            return;
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            addMessage('❌ La imagen es muy grande. Por favor, sube una imagen de menos de 5MB.', 'bot');
            return;
        }

        // Create image preview
        const reader = new FileReader();
        reader.onload = function(e) {
            const imageData = {
                url: e.target.result,
                name: file.name,
                size: (file.size / 1024).toFixed(1) + ' KB'
            };

            // Add image message to chat
            addMessage('', 'user', imageData);

            // Show typing indicator
            addMessage('🔍 Analizando imagen...', 'bot');

            // Simulate AI photo analysis
            setTimeout(() => {
                // Remove typing indicator
                const chatMessages = document.getElementById('chatMessages');
                const lastMessage = chatMessages.lastElementChild;
                if (lastMessage && lastMessage.textContent.includes('Analizando imagen')) {
                    lastMessage.remove();
                }

                // Generate AI response based on image analysis
                const analysisResponse = generateImageAnalysisResponse(file.name);
                addMessage(analysisResponse, 'bot');
            }, 2500);
        };

        reader.onerror = function() {
            addMessage('❌ Error al procesar la imagen. Por favor, intenta de nuevo.', 'bot');
        };

        reader.readAsDataURL(file);
    }

    // Reset file input
    event.target.value = '';
}

// Generate Image Analysis Response
function generateImageAnalysisResponse(fileName) {
    const deviceResponses = [
        '🔍 He identificado un **Refrigerador Samsung RT32K5070S8**. Consumo estimado: 180-200W. ¿Es correcto? ¿Está siempre conectado o tienes horarios específicos de mayor uso?',

    ];

    return deviceResponses[Math.floor(Math.random() * deviceResponses.length)];
}

// Open Image Modal
function openImageModal(imageUrl, imageName) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="image-modal-content">
            <div class="image-modal-header">
                <h3>📷 ${imageName}</h3>
                <button class="image-modal-close" onclick="closeImageModal()">&times;</button>
            </div>
            <div class="image-modal-body">
                <img src="${imageUrl}" alt="${imageName}" />
            </div>
        </div>
    `;

    // Add to body
    document.body.appendChild(modal);

    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeImageModal();
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeImageModal();
        }
    });
}

// Close Image Modal
function closeImageModal() {
    const modal = document.querySelector('.image-modal');
    if (modal) {
        modal.remove();
    }
}

// Add Quick Message
function addQuickMessage(message) {
    const chatInput = document.getElementById('chatInput');
    chatInput.value = message;
    sendMessage();
}

// Inventory Setup
function setupInventory() {
    // This would handle inventory management
    // For now, we'll just setup the search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', filterInventory);
    }
}

// Filter Inventory
function filterInventory(event) {
    const searchTerm = event.target.value.toLowerCase();
    const rows = document.querySelectorAll('#inventoryTableBody tr');

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Open Add Device Modal (placeholder)
function openAddDevice() {
    alert('Funcionalidad de agregar dispositivo - En desarrollo\n\nPor ahora puedes usar el chatbot IA para agregar dispositivos de forma inteligente.');
}

// Recommendations Setup
function setupRecommendations() {
    const acceptButtons = document.querySelectorAll('.btn-accept');
    const dismissButtons = document.querySelectorAll('.btn-dismiss');

    acceptButtons.forEach(button => {
        button.addEventListener('click', handleAcceptRecommendation);
    });

    dismissButtons.forEach(button => {
        button.addEventListener('click', handleDismissRecommendation);
    });
}

// Handle Accept Recommendation
function handleAcceptRecommendation(event) {
    const card = event.target.closest('.recommendation-card');
    const title = card.querySelector('h3').textContent;

    // Simulate action based on recommendation
    showNotification(`✅ Recomendación aceptada: ${title}`, 'success');

    // Add fade out animation
    card.style.opacity = '0.5';
    card.style.transform = 'scale(0.95)';
}

// Handle Dismiss Recommendation
function handleDismissRecommendation(event) {
    const card = event.target.closest('.recommendation-card');
    const title = card.querySelector('h3').textContent;

    showNotification(`❌ Recomendación descartada: ${title}`, 'info');

    // Add fade out animation
    card.style.opacity = '0.3';
    card.style.transform = 'scale(0.95)';
}

// Show Notification
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#FF8C00' : '#2E8B57'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after delay
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Utility Functions
function formatNumber(num) {
    return new Intl.NumberFormat('es-PE').format(num);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'PEN'
    }).format(amount);
}

// Animation Utils
function animateValue(element, start, end, duration) {
    const startTime = performance.now();
    const update = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = start + (end - start) * progress;
        element.textContent = Math.round(current);

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    };
    requestAnimationFrame(update);
}

// Performance Optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export functions for global use
window.addQuickMessage = addQuickMessage;
window.openAddDevice = openAddDevice;