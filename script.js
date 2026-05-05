// Get all input elements
const monthlyInvestmentInput = document.getElementById('monthly-investment');
const monthlyInvestmentSlider = document.getElementById('monthly-investment-slider');
const annualRateInput = document.getElementById('annual-rate');
const annualRateSlider = document.getElementById('annual-rate-slider');
const timePeriodInput = document.getElementById('time-period');
const timePeriodSlider = document.getElementById('time-period-slider');

// Get result display elements
const investedAmountDisplay = document.getElementById('invested-amount');
const returnsAmountDisplay = document.getElementById('returns-amount');
const totalValueDisplay = document.getElementById('total-value');
const investedPercentDisplay = document.getElementById('invested-percent');
const pieInvestedCircle = document.getElementById('pie-invested');

/**
 * Format number to Indian numbering system with comma separators
 * @param {number} num - Number to format
 * @returns {string} Formatted number string
 */
function formatIndianNumber(num) {
    return Math.round(num).toLocaleString('en-IN');
}

/**
 * Calculate SIP investment
 * Formula: FV = P × [((1 + r)^n - 1) / r] × (1 + r)
 * Where:
 * - P = Monthly investment
 * - r = Monthly interest rate (annual rate / 12 / 100)
 * - n = Number of months
 * - FV = Future value (total value)
 */
function calculateSIP() {
    const monthlyInvestment = parseFloat(monthlyInvestmentInput.value) || 0;
    const annualRate = parseFloat(annualRateInput.value) || 0;
    const timePeriodYears = parseFloat(timePeriodInput.value) || 0;

    // Convert annual rate to monthly rate (as decimal)
    const monthlyRate = annualRate / 12 / 100;
    const numberOfMonths = timePeriodYears * 12;

    // Calculate future value using SIP formula
    let totalValue = 0;
    if (monthlyRate === 0) {
        // Simple case: no interest
        totalValue = monthlyInvestment * numberOfMonths;
    } else {
        // SIP formula: FV = P × [((1 + r)^n - 1) / r] × (1 + r)
        totalValue = monthlyInvestment * 
                    (((Math.pow(1 + monthlyRate, numberOfMonths) - 1) / monthlyRate) * 
                    (1 + monthlyRate));
    }

    const investedAmount = monthlyInvestment * numberOfMonths;
    const returns = totalValue - investedAmount;

    // Update displays
    investedAmountDisplay.textContent = formatIndianNumber(investedAmount);
    returnsAmountDisplay.textContent = formatIndianNumber(returns);
    totalValueDisplay.textContent = formatIndianNumber(totalValue);

    // Update pie chart
    updatePieChart(investedAmount, returns);
}

/**
 * Update the pie chart based on invested amount and returns
 */
function updatePieChart(invested, returns) {
    const total = invested + returns;
    
    if (total === 0) {
        investedPercentDisplay.textContent = '0%';
        pieInvestedCircle.setAttribute('stroke-dasharray', '0 100');
        return;
    }

    const investedPercent = Math.round((invested / total) * 100);
    investedPercentDisplay.textContent = investedPercent + '%';

    // Update pie chart stroke-dasharray to show proportions
    // strokeDasharray: "investedLength totalLength"
    pieInvestedCircle.setAttribute('stroke-dasharray', `${investedPercent} 100`);
}

/**
 * Sync input field with slider and recalculate
 */
function syncInputToSlider(input, slider) {
    input.addEventListener('input', () => {
        slider.value = input.value;
        calculateSIP();
    });
}

/**
 * Sync slider with input field and recalculate
 */
function syncSliderToInput(slider, input) {
    slider.addEventListener('input', () => {
        input.value = slider.value;
        calculateSIP();
    });
}

// Setup bidirectional sync for monthly investment
syncInputToSlider(monthlyInvestmentInput, monthlyInvestmentSlider);
syncSliderToInput(monthlyInvestmentSlider, monthlyInvestmentInput);

// Setup bidirectional sync for annual rate
syncInputToSlider(annualRateInput, annualRateSlider);
syncSliderToInput(annualRateSlider, annualRateInput);

// Setup bidirectional sync for time period
syncInputToSlider(timePeriodInput, timePeriodSlider);
syncSliderToInput(timePeriodSlider, timePeriodInput);

// Initial calculation
calculateSIP();
