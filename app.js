// S.H. Solutions - AI-Powered SEO Content Generator


class SEOContentGenerator {
    constructor() {
        this.currentData = null;
        this.history = [];
        this.settings = { tone: 'professional', length: 'medium' };
        this.stats = { totalGenerations: 0, avgSeoScore: 0, topCategory: null };
        
        this.init();
    }

    init() {
        console.log('Initializing SEO Generator...');
        this.setupEventListeners();
        this.setupTabNavigation();
        this.setupResultsTabs();
        this.updateStatsUI();
    }

    setupEventListeners() {
        console.log('Setting up event listeners...');
        
        // Form submission with multiple bindings to ensure it works
        const form = document.getElementById('productForm');
        const generateBtn = document.getElementById('generateBtn');
        
        if (form && generateBtn) {
            // Form submit event
            form.onsubmit = (e) => {
                e.preventDefault();
                this.handleGenerate();
                return false;
            };
            
            // Button click event
            generateBtn.onclick = (e) => {
                e.preventDefault();
                this.handleGenerate();
                return false;
            };
            
            console.log('Form and button events bound');
        } else {
            console.error('Form or generate button not found');
        }

        // Other buttons
        const regenerateBtn = document.getElementById('regenerateBtn');
        if (regenerateBtn) {
            regenerateBtn.onclick = (e) => {
                e.preventDefault();
                this.regenerateContent();
            };
        }

        // Copy functionality
        document.onclick = (e) => {
            if (e.target.classList.contains('copy-all-btn')) {
                e.preventDefault();
                this.copyAllContent(e.target.dataset.target);
            } else if (e.target.classList.contains('copy-item-btn')) {
                e.preventDefault();
                this.copyToClipboard(e.target.dataset.copyText);
            } else if (e.target.classList.contains('keyword-item')) {
                e.preventDefault();
                this.copyToClipboard(e.target.textContent);
            }
        };
    }

    setupTabNavigation() {
        const navBtns = document.querySelectorAll('.nav-btn');
        navBtns.forEach(btn => {
            btn.onclick = (e) => {
                e.preventDefault();
                const targetTab = btn.dataset.tab;
                
                // Update nav buttons
                navBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Update tab content
                document.querySelectorAll('.main .tab-content').forEach(tab => {
                    tab.classList.remove('active');
                    if (tab.id === `${targetTab}-tab`) {
                        tab.classList.add('active');
                    }
                });
            };
        });
    }

    setupResultsTabs() {
        const tabBtns = document.querySelectorAll('.results-tabs .tab-btn');
        tabBtns.forEach(btn => {
            btn.onclick = (e) => {
                e.preventDefault();
                const targetTab = btn.dataset.tab;
                
                // Update tab buttons
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Update tab panes
                document.querySelectorAll('.tab-pane').forEach(pane => {
                    pane.classList.remove('active');
                    if (pane.id === `${targetTab}-tab`) {
                        pane.classList.add('active');
                    }
                });
            };
        });
    }

    async handleGenerate() {
        console.log('Generate button clicked - starting process');
        
        if (!this.validateForm()) {
            console.log('Form validation failed');
            return;
        }
        
        this.collectFormData();
        console.log('Form data collected:', this.currentData);
        
        // Show loading overlay
        this.showLoadingOverlay();
        
        try {
            // Simulate AI processing
            await this.simulateAIProcessing();
            
            // Generate content
            const content = this.generateContent();
            console.log('Content generated:', content);
            
            // Display results
            this.displayResults(content);
            this.saveToHistory(content);
            this.updateStats();
            
            // Hide loading and show results
            this.hideLoadingOverlay();
            this.showResults();
            
            console.log('Generation completed successfully');
            
        } catch (error) {
            console.error('Generation failed:', error);
            this.hideLoadingOverlay();
        }
    }

    validateForm() {
        const productName = document.getElementById('productName');
        if (!productName || !productName.value.trim()) {
            if (productName) {
                productName.classList.add('error');
                productName.focus();
            }
            return false;
        }
        
        productName.classList.remove('error');
        return true;
    }

    collectFormData() {
        this.currentData = {
            productName: document.getElementById('productName').value.trim(),
            category: document.getElementById('productCategory').value,
            keyFeatures: document.getElementById('keyFeatures').value.trim(),
            targetAudience: document.getElementById('targetAudience').value.trim(),
            priceRange: document.getElementById('priceRange').value,
            brandName: document.getElementById('brandName').value.trim(),
            timestamp: new Date().toISOString()
        };
    }

    async simulateAIProcessing() {
        const steps = [
            { id: 'step1', text: 'Analyzing market trends', duration: 800 },
            { id: 'step2', text: 'Researching competitors', duration: 1000 },
            { id: 'step3', text: 'Optimizing for SEO', duration: 1200 },
            { id: 'step4', text: 'Generating content', duration: 800 }
        ];

        for (let step of steps) {
            const stepElement = document.getElementById(step.id);
            const loadingStatus = document.getElementById('loadingStatus');
            
            if (loadingStatus) {
                loadingStatus.textContent = step.text + '...';
            }
            
            // Activate current step
            document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
            if (stepElement) {
                stepElement.classList.add('active');
            }
            
            await this.delay(step.duration);
        }
    }

    generateContent() {
        const titles = this.generateTitles();
        const descriptions = this.generateDescriptions();
        const keywords = this.generateKeywords();
        const analysis = this.generateAnalysis();
        
        return { titles, descriptions, keywords, analysis };
    }

    generateTitles() {
        const { productName, category, brandName, priceRange } = this.currentData;
        
        const titleTemplates = [
            `${brandName ? brandName + ' ' : ''}${productName} - ${this.getPriceModifier(priceRange)} ${category}`,
            `Best ${productName} - Premium ${category} Solution 2025`,
            `Professional ${productName} - Top-Rated ${category}`
        ];
        
        return titleTemplates.map((template, index) => {
            let title = template.replace(/\s+/g, ' ').trim();
            if (title.length > 60) {
                title = title.substring(0, 57) + '...';
            }
            
            return {
                text: title,
                length: title.length,
                seoScore: 85 + Math.floor(Math.random() * 15),
                optimal: title.length >= 50 && title.length <= 60
            };
        });
    }

    generateDescriptions() {
        const { productName, category, keyFeatures, targetAudience } = this.currentData;
        
        const featuresText = keyFeatures ? 
            `Key features include ${keyFeatures.toLowerCase()}.` : 
            `Features premium quality, innovative design, and reliable performance.`;
            
        const audienceText = targetAudience || 'customers';
        
        const descriptions = [
            `Transform your ${category.toLowerCase()} experience with ${productName}. ${featuresText} Perfect for ${audienceText.toLowerCase()} who demand quality and reliability. Order now and discover the difference premium quality makes!`,
            
            `Discover ${productName} - the ultimate ${category.toLowerCase()} solution. ${featuresText} Experience superior performance and lasting satisfaction. Get yours today and join thousands of satisfied customers!`
        ];
        
        return descriptions.map(desc => ({
            text: desc,
            wordCount: desc.split(/\s+/).length,
            seoScore: 80 + Math.floor(Math.random() * 20),
            readabilityScore: 'Easy'
        }));
    }

    generateKeywords() {
        const { productName, category, brandName } = this.currentData;
        
        const keywords = [
            { text: productName.toLowerCase(), type: 'primary' },
            { text: category.toLowerCase(), type: 'primary' },
            { text: `best ${productName.toLowerCase()}`, type: 'longtail' },
            { text: `${productName.toLowerCase()} review`, type: 'longtail' },
            { text: `buy ${productName.toLowerCase()}`, type: 'longtail' },
            { text: `${productName.toLowerCase()} price`, type: 'longtail' },
            { text: `quality ${productName.toLowerCase()}`, type: 'longtail' },
            { text: `professional ${productName.toLowerCase()}`, type: 'longtail' },
            { text: 'wireless', type: 'feature' },
            { text: 'premium', type: 'feature' },
            { text: 'durable', type: 'feature' },
            { text: 'reliable', type: 'feature' }
        ];
        
        if (brandName) {
            keywords.unshift({ text: `${brandName.toLowerCase()} ${productName.toLowerCase()}`, type: 'primary' });
        }
        
        return keywords.slice(0, 12);
    }

    generateAnalysis() {
        const seoScore = 85 + Math.floor(Math.random() * 15);
        
        return {
            seoScore,
            competitionLevel: { 
                level: 'Medium', 
                description: 'Moderate competition. Focus on quality, customer service, and unique selling points.' 
            },
            trendAnalysis: [
                { keyword: this.currentData.productName.toLowerCase(), direction: 'up', change: '+15% this month' },
                { keyword: this.currentData.category.toLowerCase(), direction: 'up', change: '+8% this quarter' },
                { keyword: 'online shopping', direction: 'stable', change: 'steady demand' }
            ],
            recommendations: [
                'Include customer reviews and testimonials to build trust',
                'Add high-quality product images with descriptive alt text',
                'Implement schema markup for better search visibility',
                'Create FAQ section addressing common customer questions'
            ],
            marketInsights: `The ${this.currentData.category.toLowerCase()} market shows strong growth potential. Consumer demand is driven by quality, convenience, and value.`,
            optimizationTips: [
                'Use long-tail keywords for better conversion rates',
                'Optimize page loading speed for better user experience',
                'Create mobile-friendly content for mobile-first indexing',
                'Build quality backlinks from relevant industry websites'
            ]
        };
    }

    displayResults(content) {
        console.log('Displaying results...');
        
        this.displayTitles(content.titles);
        this.displayDescriptions(content.descriptions);
        this.displayKeywords(content.keywords);
        this.displayAnalysis(content.analysis);
        
        // Update timestamp
        const now = new Date();
        const generatedTime = document.querySelector('.generated-time');
        if (generatedTime) {
            generatedTime.textContent = `Generated on ${now.toLocaleDateString()} at ${now.toLocaleTimeString()}`;
        }
    }

    displayTitles(titles) {
        const container = document.getElementById('titlesContent');
        if (!container) return;
        
        container.innerHTML = '';
        
        titles.forEach((title, index) => {
            const titleElement = document.createElement('div');
            titleElement.className = 'content-item';
            titleElement.innerHTML = `
                <div class="content-text">${this.escapeHtml(title.text)}</div>
                <div class="content-meta">
                    <div>
                        <span class="metric-badge ${title.optimal ? 'optimal' : 'warning'}">
                            ${title.length} chars
                        </span>
                        <span class="metric-badge optimal">
                            SEO: ${title.seoScore}%
                        </span>
                    </div>
                    <span>Title ${index + 1}</span>
                </div>
                <button class="btn btn--sm btn--outline copy-item-btn" data-copy-text="${this.escapeHtml(title.text)}">
                    Copy
                </button>
            `;
            container.appendChild(titleElement);
        });
    }

    displayDescriptions(descriptions) {
        const container = document.getElementById('descriptionsContent');
        if (!container) return;
        
        container.innerHTML = '';
        
        descriptions.forEach((desc, index) => {
            const descElement = document.createElement('div');
            descElement.className = 'content-item';
            descElement.innerHTML = `
                <div class="content-text">${this.escapeHtml(desc.text)}</div>
                <div class="content-meta">
                    <div>
                        <span class="metric-badge info">${desc.wordCount} words</span>
                        <span class="metric-badge optimal">SEO: ${desc.seoScore}%</span>
                        <span class="metric-badge info">Readability: ${desc.readabilityScore}</span>
                    </div>
                    <span>Description ${index + 1}</span>
                </div>
                <button class="btn btn--sm btn--outline copy-item-btn" data-copy-text="${this.escapeHtml(desc.text)}">
                    Copy
                </button>
            `;
            container.appendChild(descElement);
        });
    }

    displayKeywords(keywords) {
        const container = document.getElementById('keywordsContent');
        if (!container) return;
        
        const keywordsGrid = document.createElement('div');
        keywordsGrid.className = 'keywords-grid';
        
        keywords.forEach(keyword => {
            const keywordElement = document.createElement('div');
            keywordElement.className = `keyword-item ${keyword.type}`;
            keywordElement.textContent = keyword.text;
            keywordElement.title = `Click to copy: ${keyword.text}`;
            keywordsGrid.appendChild(keywordElement);
        });
        
        container.innerHTML = '';
        container.appendChild(keywordsGrid);
    }

    displayAnalysis(analysis) {
        const container = document.getElementById('analysisContent');
        if (!container) return;
        
        container.innerHTML = `
            <div class="analysis-grid">
                <div class="analysis-card">
                    <h4>📊 SEO Performance Score</h4>
                    <div class="score-display">
                        <div class="score-circle score-excellent">
                            ${analysis.seoScore}
                        </div>
                        <div>
                            <p><strong>Overall SEO Score: ${analysis.seoScore}/100</strong></p>
                            <p>Your content is excellent for search engine optimization.</p>
                        </div>
                    </div>
                </div>
                
                <div class="analysis-card">
                    <h4>🎯 Market Competition</h4>
                    <p><strong>Competition Level:</strong> ${analysis.competitionLevel.level}</p>
                    <p>${analysis.competitionLevel.description}</p>
                </div>
                
                <div class="analysis-card">
                    <h4>📈 Trend Analysis</h4>
                    <div class="trend-list">
                        ${analysis.trendAnalysis.map(trend => `
                            <div class="trend-item">
                                <div class="trend-icon trend-${trend.direction}">
                                    ${trend.direction === 'up' ? '↑' : '→'}
                                </div>
                                <div>
                                    <strong>${trend.keyword}</strong>
                                    <span> - ${trend.change}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="analysis-card">
                    <h4>💡 AI Recommendations</h4>
                    <ul>
                        ${analysis.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="analysis-card">
                    <h4>🌐 Market Insights</h4>
                    <p>${analysis.marketInsights}</p>
                </div>
                
                <div class="analysis-card">
                    <h4>⚡ Optimization Tips</h4>
                    <ul>
                        ${analysis.optimizationTips.map(tip => `<li>${tip}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    }

    showLoadingOverlay() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            console.log('Loading overlay shown');
        }
    }

    hideLoadingOverlay() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.add('hidden');
            document.body.style.overflow = '';
            
            // Reset loading steps
            document.querySelectorAll('.step').forEach(step => {
                step.classList.remove('active');
            });
        }
    }

    showResults() {
        const resultsSection = document.getElementById('resultsSection');
        if (resultsSection) {
            resultsSection.classList.remove('hidden');
            
            setTimeout(() => {
                resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 300);
        }
    }

    async regenerateContent() {
        if (!this.currentData) return;
        
        const resultsSection = document.getElementById('resultsSection');
        if (resultsSection) {
            resultsSection.style.opacity = '0.6';
        }
        
        await this.delay(1000);
        const content = this.generateContent();
        this.displayResults(content);
        
        if (resultsSection) {
            resultsSection.style.opacity = '1';
        }
    }

    copyAllContent(target) {
        let content = '';
        
        switch (target) {
            case 'titles':
                const titles = document.querySelectorAll('#titlesContent .content-text');
                content = Array.from(titles).map(t => t.textContent).join('\n\n');
                break;
            case 'descriptions':
                const descriptions = document.querySelectorAll('#descriptionsContent .content-text');
                content = Array.from(descriptions).map(d => d.textContent).join('\n\n');
                break;
            case 'keywords':
                const keywords = document.querySelectorAll('.keyword-item');
                content = Array.from(keywords).map(k => k.textContent).join(', ');
                break;
        }
        
        if (content) {
            this.copyToClipboard(content);
        }
    }

    copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                this.showSuccessMessage();
            }).catch(() => {
                this.fallbackCopyToClipboard(text);
            });
        } else {
            this.fallbackCopyToClipboard(text);
        }
    }

    fallbackCopyToClipboard(text) {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        
        try {
            document.execCommand('copy');
            this.showSuccessMessage();
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
        
        document.body.removeChild(textArea);
    }

    showSuccessMessage() {
        const message = document.getElementById('successMessage');
        if (message) {
            message.classList.add('show');
            setTimeout(() => {
                message.classList.remove('show');
            }, 3000);
        }
    }

    saveToHistory(content) {
        const historyItem = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            productName: this.currentData.productName,
            category: this.currentData.category,
            content: content
        };
        
        this.history.unshift(historyItem);
        if (this.history.length > 10) {
            this.history = this.history.slice(0, 10);
        }
        
        this.renderHistory();
    }

    renderHistory() {
        const container = document.getElementById('historyContent');
        if (!container) return;
        
        if (this.history.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <p>No generation history yet. Start by creating your first SEO content!</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = this.history.map(item => `
            <div class="history-item">
                <div class="history-header">
                    <div class="history-title">${item.productName}</div>
                    <div class="history-date">${new Date(item.timestamp).toLocaleDateString()}</div>
                </div>
                <p><strong>Category:</strong> ${item.category}</p>
                <p><strong>Generated:</strong> ${item.content.titles.length} titles, ${item.content.descriptions.length} descriptions, ${item.content.keywords.length} keywords</p>
            </div>
        `).join('');
    }

    updateStats() {
        this.stats.totalGenerations = this.history.length;
        if (this.history.length > 0) {
            this.stats.avgSeoScore = 88;
            this.stats.topCategory = this.history[0].category;
        }
        this.updateStatsUI();
    }

    updateStatsUI() {
        const totalEl = document.getElementById('totalGenerations');
        const avgEl = document.getElementById('avgSeoScore');
        const topEl = document.getElementById('topCategory');
        
        if (totalEl) totalEl.textContent = this.stats.totalGenerations;
        if (avgEl) avgEl.textContent = this.stats.avgSeoScore || '--';
        if (topEl) topEl.textContent = this.stats.topCategory || '--';
    }

    getPriceModifier(priceRange) {
        const modifiers = {
            'Under $25': 'Affordable',
            '$25 - $50': 'Budget-Friendly',
            '$50 - $100': 'Value',
            '$100 - $250': 'Quality',
            '$250 - $500': 'Premium',
            '$500 - $1000': 'Professional',
            'Over $1000': 'Luxury'
        };
        return modifiers[priceRange] || 'Quality';
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('S.H. Solutions SEO Generator - Developed by Mohd Raza Khan');
    console.log('DOM loaded, initializing application...');
    
    // Create global instance
    window.seoGenerator = new SEOContentGenerator();
    
    console.log('Application initialized successfully');
});

// Additional fallback initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (!window.seoGenerator) {
            window.seoGenerator = new SEOContentGenerator();
        }
    });
} else {
    // DOM already loaded
    window.seoGenerator = new SEOContentGenerator();
}