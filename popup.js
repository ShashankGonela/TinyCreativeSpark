// Extension state
let currentWord = '';
let currentType = '';
let currentContent = '';

// DOM elements
const inputSection = document.getElementById('input-section');
const loadingSection = document.getElementById('loading-section');
const outputSection = document.getElementById('output-section');
const errorSection = document.getElementById('error-section');

const wordInput = document.getElementById('word-input');
const generateBtn = document.getElementById('generate-btn');
const outputType = document.getElementById('output-type');
const outputContent = document.getElementById('output-content');
const interactionButtons = document.getElementById('interaction-buttons');
const generateAgainBtn = document.getElementById('generate-again-btn');
const startFreshBtn = document.getElementById('start-fresh-btn');
const retryBtn = document.getElementById('retry-btn');
const errorMessage = document.getElementById('error-message');

// Content types and their icons
const contentTypes = [
    { type: 'poem', icon: '📝', title: 'Poem' },
    { type: 'riddle', icon: '🧩', title: 'Riddle' },
    { type: 'joke', icon: '😄', title: 'Joke' }
];

// Initialize the extension
document.addEventListener('DOMContentLoaded', function() {
    // Event listeners
    generateBtn.addEventListener('click', handleGenerate);
    generateAgainBtn.addEventListener('click', handleGenerateAgain);
    startFreshBtn.addEventListener('click', handleStartFresh);
    retryBtn.addEventListener('click', handleRetry);
    
    // Enter key support for input
    wordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleGenerate();
        }
    });
    
    // Focus on input when popup opens
    wordInput.focus();
});

// Handle initial generation
async function handleGenerate() {
    const word = wordInput.value.trim();
    
    if (!word) {
        wordInput.focus();
        return;
    }
    
    currentWord = word;
    await generateContent();
}

// Handle generate again with same word
async function handleGenerateAgain() {
    await generateContent();
}

// Handle start fresh
function handleStartFresh() {
    currentWord = '';
    currentType = '';
    currentContent = '';
    
    showSection('input');
    wordInput.value = '';
    wordInput.focus();
}

// Handle retry after error
async function handleRetry() {
    if (currentWord) {
        await generateContent();
    } else {
        handleStartFresh();
    }
}

// Main content generation function
async function generateContent() {
    try {
        showSection('loading');
        
        // Randomly select content type
        const randomType = contentTypes[Math.floor(Math.random() * contentTypes.length)];
        currentType = randomType.type;
        
        // Update output header
        outputType.textContent = `${randomType.icon} ${randomType.title}`;
        
        // Generate content based on type
        const content = await generateContentByType(currentType, currentWord);
        currentContent = content;
        
        // Display content
        displayContent(currentType, content);
        
        // Setup interaction buttons
        setupInteractionButtons(currentType);
        
        showSection('output');
        
    } catch (error) {
        console.error('Generation failed:', error);
        showError('Failed to generate content. Please make sure Ollama is running with Phi3:mini model.');
    }
}

// Generate content based on type
async function generateContentByType(type, word) {
    let prompt = '';
    
    switch (type) {
        case 'poem':
            prompt = `Write a short 2-line poem about "${word}". Make it creative and meaningful. Return only the poem, no additional text.`;
            break;
        case 'riddle':
            prompt = `Create a short riddle about "${word}". Format: First the riddle question, then on a new line "Answer: [answer]", then explain why that answer is correct. Be creative but not too obscure.`;
            break;
        case 'joke':
            prompt = `Tell a short, clean joke about "${word}". Make it family-friendly and clever. Return only the joke, no additional text.`;
            break;
    }
    
    return await callOllama(prompt);
}

// Display content in the UI
function displayContent(type, content) {
    outputContent.innerHTML = '';
    
    switch (type) {
        case 'poem':
            displayPoem(content);
            break;
        case 'riddle':
            displayRiddle(content);
            break;
        case 'joke':
            displayJoke(content);
            break;
    }
}

// Display poem content
function displayPoem(content) {
    const lines = content.split('\n').filter(line => line.trim());
    lines.forEach(line => {
        const lineElement = document.createElement('span');
        lineElement.className = 'poem-line';
        lineElement.textContent = line.trim();
        outputContent.appendChild(lineElement);
    });
}

// Display riddle content
function displayRiddle(content) {
    const parts = content.split('Answer:');
    const riddle = parts[0].trim();
    const answerPart = parts[1] ? parts[1].trim() : '';
    
    const riddleElement = document.createElement('div');
    riddleElement.className = 'riddle-question';
    riddleElement.textContent = riddle;
    outputContent.appendChild(riddleElement);
    
    // Store answer for reveal button
    outputContent.dataset.riddleAnswer = answerPart;
}

// Display joke content
function displayJoke(content) {
    const lines = content.split('\n').filter(line => line.trim());
    
    if (lines.length > 1) {
        // Multi-line joke (setup + punchline)
        const setup = lines.slice(0, -1).join(' ');
        const punchline = lines[lines.length - 1];
        
        const setupElement = document.createElement('div');
        setupElement.className = 'joke-setup';
        setupElement.textContent = setup;
        outputContent.appendChild(setupElement);
        
        const punchlineElement = document.createElement('div');
        punchlineElement.className = 'joke-punchline';
        punchlineElement.textContent = punchline;
        outputContent.appendChild(punchlineElement);
    } else {
        // Single line joke
        const jokeElement = document.createElement('div');
        jokeElement.textContent = content;
        outputContent.appendChild(jokeElement);
    }
}

// Setup interaction buttons based on content type
function setupInteractionButtons(type) {
    interactionButtons.innerHTML = '';
    
    switch (type) {
        case 'poem':
            addButton('Change Mood 🎭', 'btn-accent', handleChangeMood);
            addButton('Make it Longer ➕', 'btn-success', handleMakeLonger);
            break;
        case 'riddle':
            addButton('Reveal Answer 👀', 'btn-accent', handleRevealAnswer);
            break;
        case 'joke':
            addButton("Didn't get it? 🤔", 'btn-accent', handleExplainJoke);
            break;
    }
}

// Add button helper
function addButton(text, className, handler) {
    const button = document.createElement('button');
    button.className = `btn ${className}`;
    button.textContent = text;
    button.addEventListener('click', handler);
    interactionButtons.appendChild(button);
}

// Handle change mood for poem
async function handleChangeMood() {
    const moods = ['happy', 'sad', 'motivational', 'mysterious', 'romantic', 'energetic'];
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    
    try {
        showSection('loading');
        const prompt = `Rewrite this poem in a ${randomMood} mood, keeping it 2 lines: "${currentContent}"`;
        const newContent = await callOllama(prompt);
        
        currentContent = newContent;
        displayPoem(newContent);
        showSection('output');
        
    } catch (error) {
        console.error('Mood change failed:', error);
        showError('Failed to change mood. Please try again.');
    }
}

// Handle make longer for poem
async function handleMakeLonger() {
    try {
        showSection('loading');
        const prompt = `Expand this 2-line poem to 4 lines, keeping the same theme and style: "${currentContent}"`;
        const newContent = await callOllama(prompt);
        
        currentContent = newContent;
        displayPoem(newContent);
        showSection('output');
        
    } catch (error) {
        console.error('Poem expansion failed:', error);
        showError('Failed to expand poem. Please try again.');
    }
}

// Handle reveal answer for riddle
async function handleRevealAnswer() {
    const answerData = outputContent.dataset.riddleAnswer;
    
    if (answerData) {
        // Show stored answer
        const answerElement = document.createElement('div');
        answerElement.className = 'riddle-answer';
        answerElement.innerHTML = `<strong>Answer:</strong> ${answerData}`;
        outputContent.appendChild(answerElement);
        
        // Remove the reveal button
        const revealBtn = interactionButtons.querySelector('.btn-accent');
        if (revealBtn) revealBtn.remove();
    } else {
        // Generate explanation if no stored answer
        try {
            showSection('loading');
            const prompt = `Explain the answer to this riddle and why it's correct: "${currentContent}"`;
            const explanation = await callOllama(prompt);
            
            const explanationElement = document.createElement('div');
            explanationElement.className = 'riddle-answer';
            explanationElement.innerHTML = `<strong>Answer & Explanation:</strong><br>${explanation}`;
            outputContent.appendChild(explanationElement);
            
            showSection('output');
            
            // Remove the reveal button
            const revealBtn = interactionButtons.querySelector('.btn-accent');
            if (revealBtn) revealBtn.remove();
            
        } catch (error) {
            console.error('Answer reveal failed:', error);
            showError('Failed to reveal answer. Please try again.');
        }
    }
}

// Handle explain joke
async function handleExplainJoke() {
    try {
        showSection('loading');
        const prompt = `Explain this joke in simple terms and why it's funny: "${currentContent}"`;
        const explanation = await callOllama(prompt);
        
        const explanationElement = document.createElement('div');
        explanationElement.className = 'explanation';
        explanationElement.innerHTML = `<strong>Explanation:</strong><br>${explanation}`;
        outputContent.appendChild(explanationElement);
        
        showSection('output');
        
        // Remove the explain button
        const explainBtn = interactionButtons.querySelector('.btn-accent');
        if (explainBtn) explainBtn.remove();
        
    } catch (error) {
        console.error('Joke explanation failed:', error);
        showError('Failed to explain joke. Please try again.');
    }
}

// Call Ollama API
async function callOllama(prompt) {
    try {
        const response = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'phi3:mini',
                prompt: prompt,
                stream: false,
                options: {
                    temperature: 0.8,
                    num_predict: 150,
                    top_k: 40,
                    top_p: 0.9
                }
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Response error:', errorText);
            
            if (response.status === 404) {
                throw new Error('Model not found. Try: ollama pull phi3:mini');
            } else if (response.status === 403) {
                throw new Error('Access forbidden. Check CORS settings and restart Ollama.');
            } else {
                throw new Error(`HTTP ${response.status}: ${errorText}`);
            }
        }

        const data = await response.json();
        console.log('Ollama response:', data);
        
        if (data.response) {
            return data.response.trim();
        } else {
            throw new Error('No response from model');
        }
        
    } catch (error) {
        if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
            throw new Error('Cannot connect to Ollama. Make sure it\'s running on port 11435: ollama serve');
        }
        console.error('Ollama API call failed:', error);
        throw error;
    }
}

// Show different sections
function showSection(section) {
    // Hide all sections
    inputSection.classList.add('hidden');
    loadingSection.classList.add('hidden');
    outputSection.classList.add('hidden');
    errorSection.classList.add('hidden');
    
    // Show requested section
    switch (section) {
        case 'input':
            inputSection.classList.remove('hidden');
            break;
        case 'loading':
            loadingSection.classList.remove('hidden');
            break;
        case 'output':
            outputSection.classList.remove('hidden');
            break;
        case 'error':
            errorSection.classList.remove('hidden');
            break;
    }
}

// Show error message with better formatting
function showError(message) {
    errorMessage.innerHTML = `
        <div class="error-title">😵 Oops!</div>
        <div class="error-description">${message}</div>
        <div class="error-help">
            <strong>Quick fixes:</strong><br>
            1. Make sure Ollama is running: <code>ollama serve</code><br>
            2. Install the model: <code>ollama pull phi3:mini</code><br>
            3. Check if port 11434 is available<br>
            4. Try: <code>ollama list</code> to see available models
        </div>
    `;
    showSection('error');
}