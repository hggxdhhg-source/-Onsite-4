// loma.js - JavaScript for Islam WEXY site
// Dark mode toggle
document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.getElementById('darkToggle');
  if (toggle) {
    toggle.addEventListener('change', () => {
      document.documentElement.classList.toggle('dark');
    });
  }

  // Pricing toggle (Monthly / Yearly)
  const monthlyBtn = document.getElementById('monthlyBtn');
  const yearlyBtn = document.getElementById('yearlyBtn');
  const priceElements = document.querySelectorAll('.text-3xl.font-bold');

  if (monthlyBtn && yearlyBtn && priceElements.length >= 3) {
    let isMonthly = true;

    function updatePrices() {
      const prices = isMonthly ? ['$0', '$29', '$49'] : ['$0', '$276', '$441']; // Yearly: *12 with discount feel
      priceElements.forEach((el, index) => {
        if (index < prices.length) {
          el.innerHTML = prices[index] + '<span class="text-base font-normal text-gray-500 dark:text-gray-400">/' + (isMonthly ? 'Month' : 'Year') + '</span>';
        }
      });
    }

    monthlyBtn.addEventListener('click', () => {
      isMonthly = true;
      monthlyBtn.classList.add('bg-green-500', 'text-white');
      monthlyBtn.classList.remove('text-gray-700', 'dark:text-gray-300');
      yearlyBtn.classList.remove('bg-green-500', 'text-white');
      yearlyBtn.classList.add('text-gray-700', 'dark:text-gray-300');
      updatePrices();
    });

    yearlyBtn.addEventListener('click', () => {
      isMonthly = false;
      yearlyBtn.classList.add('bg-green-500', 'text-white');
      yearlyBtn.classList.remove('text-gray-700', 'dark:text-gray-300');
      monthlyBtn.classList.remove('bg-green-500', 'text-white');
      monthlyBtn.classList.add('text-gray-700', 'dark:text-gray-300');
      updatePrices();
    });

    // Initial call
    updatePrices();
  }
});

