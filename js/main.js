/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */ 
const sidebar =document.getElementById('sidebar');
const sidebarOverlay =document.getElementById('sidebar-overlay');
const menuBtn =document.getElementById('header-menu-btn');
const closeBtn =document.getElementById('sidebar-close-btn');
const searchInput = document.getElementById('search-input');
const btnAll = document.getElementById('btn-all');
const btnegyptian = document.getElementById('btn-egyptian');
const gridViewBtn = document.getElementById('grid-view-btn');
const listViewBtn = document.getElementById('list-view-btn');
const recipesGrid = document.getElementById('recipes-grid');
const productSearchInput = document.getElementById('product-search-input');
const searchProductBtn = document.getElementById('search-product-btn');
const barcodeInput = document.getElementById('barcode-input');
const lookupBarcodeBtn = document.getElementById('lookup-barcode-btn');
const productsGrid = document.getElementById('products-grid');
const productsCount = document.getElementById('products-count');
const nutriScoreFilters = document.querySelectorAll('.nutri-score-filter');
const productCategoryBtns = document.querySelectorAll('.product-category-btn');
async function getMeals() {
    const loadingOverlay = document.getElementById("app-loading-overlay");
    try {
        let response = await fetch('https://nutriplan-api.vercel.app/meals');
        
        let data = await response.json(); 
        console.log("The data that was returned", data);
        
       let meals = data.results || [];
        displaymeals(meals);
    } catch (error) {
        console.log("حصل خطأ أثناء جلب البيانات:", error);
    } finally {
        if (loadingOverlay) {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
            }, 500);
        }
    }
}

async function displayCategories(categoriesArray) {
    let container = document.getElementById('categories-grid');
    if (!container) return;
    
    let cartona = '';
    categoriesArray.forEach(cat => {
        cartona += `
            <div class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
                data-category="${cat.name || cat}" onclick="filterByCategory('${cat.name || cat}')">
                <div class="flex items-center gap-2.5">
                    <div class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                        <i class="fa-solid fa-utensils"></i>
                    </div>
                    <div>
                        <h3 class="text-sm font-bold text-gray-900">${cat.name || cat}</h3>
                    </div>
                </div>
            </div>
        `;
    });
    container.innerHTML = cartona;
}

function displaymeals(mealsArray) {
    let cartona = ``;
    
    if (!mealsArray || mealsArray.length === 0) {
        document.getElementById('mealsRow').innerHTML = `<p class="text-center col-12">لا توجد وجبات متاحة حالياً.</p>`;
        return;
    }

    mealsArray.forEach(meal => {
        cartona += `
        <div class="col-md-3 mb-4">
            <div class="meal-card card h-100 shadow-sm border-0 rounded-3 overflow-hidden">
                <img src="${meal.image || meal.thumbnail || 'https://via.placeholder.com/300'}" class="card-img-top object-fit-cover" style="height: 200px;" alt="${meal.title}">
                <div class="card-body d-flex flex-column justify-content-between">
                    <h5 class="card-title fw-bold text-dark">${meal.title}</h5>
                    <div class="flex gap-2 mt-3">
                        <button class="btn btn-outline-success w-50 rounded-pill text-sm" onclick="viewMealDetails('${meal.id || ''}')">Details</button>
                        <button class="btn btn-success w-50 rounded-pill text-sm" onclick="addFoodLogItem({name: '${meal.title}', calories: ${meal.calories || 350}, protein: ${meal.protein || 15}, carbs: ${meal.carbs || 40}, fat: ${meal.fat || 10}, weight: '1 serving'})">+ Log</button>
                    </div>
                </div>
            </div>
        </div>`;
    });
    
    let rowElement = document.getElementById('mealsRow');
    if (rowElement) {
        rowElement.innerHTML = cartona;
    }
}
function openSidebar(){
    if (sidebar) sidebar.classList.add('active');
    if (sidebarOverlay) sidebarOverlay.classList.add('active');
}
function closeSidebar(){
    if (sidebar) sidebar.classList.remove('active');
    if (sidebarOverlay) sidebarOverlay.classList.remove('active');
}
if(menuBtn){
    menuBtn.addEventListener('click',openSidebar);
}
if(closeBtn){
    closeBtn.addEventListener('click',closeSidebar);
}
if(sidebarOverlay){
    sidebarOverlay.addEventListener('click',closeSidebar);
}
async function filterMeals(type,value) {
    const loadingOverlay = document.getElementById('app-loading-overlay');
    if(loadingOverlay){
        loadingOverlay.style.display='flex';
        loadingOverlay.style.opacity='1';
    }
    try{
    let url='';
    if(type==='category'){
        url = `https://nutriplan-api.vercel.app/meals?category=${value}`;
    }
    else if(type==='area'){
        url = `https://nutriplan-api.vercel.app/meals?area=${value}`;
    }
    else{
        url = `https://nutriplan-api.vercel.app/meals`;
    }
    let response =await fetch(url);
    let data =await response.json();
    let meals = data.results||[];
    displaymeals(meals);
    }
    catch(error){
    console.log("حصل خطأ أثناء الفلترة:", error);
    } finally {
        if (loadingOverlay) {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
            }, 500);
        }
    }
}

if(searchInput){
    searchInput.addEventListener('input',async (e)=>{
        let query = e.target.value.trim();
        const loadingOverlay = document.getElementById('app-loading-overlay');
        try{
            let response = await fetch(`https://nutriplan-api.vercel.app/meals?search=${query}`);
            let data = await response.json();
            let meals = data.results||[];
            displaymeals(meals);
        }
        catch(error){
            console.log("حصل خطأ أثناء البحث:", error);
        }
    });
}
if(btnAll){
btnAll.addEventListener('click',()=>{
    filterMeals('all', '');
})
}
if(btnegyptian){
    btnegyptian.addEventListener('click',()=>{
        filterMeals('area', 'Egyptian');
    })
};
document.querySelectorAll('.category-card').forEach(card=>{
    card.addEventListener('click',()=>{
        const categoryName = card.getAttribute('.category-card');
        if(categoryName){
            filterMeals('category',categoryName)
        }
    });
});
if(gridViewBtn && listViewBtn && recipesGrid){
    gridViewBtn.addEventListener('click',()=>{
        gridViewBtn.className='grid grid-cols-4 gap-5';
        listViewBtn.classList.add = 'bg-white', 'shadow-sm';
        recipesGrid.classList.remove = 'bg-white', 'shadow-sm';
    });
    listViewBtn.addEventListener('click',()=>{
        gridViewBtn.className='grid grid-cols-1 gap-4';
        listViewBtn.classList.add = 'bg-white', 'shadow-sm';
        recipesGrid.classList.remove = 'bg-white', 'shadow-sm';
    });
}
async function viewMealDetails(mealId) {
    if (!mealId) return;
    
    const loadingOverlay = document.getElementById("app-loading-overlay");
    if (loadingOverlay) {
        loadingOverlay.style.display = 'flex';
        loadingOverlay.style.opacity = '1';
    }

    try {
        let response = await fetch(`https://nutriplan-api.vercel.app/meals/${mealId}`);
        let data = await response.json();
                let meal = data.result || data; 
                document.querySelector('#meal-details h1').innerText = meal.title || meal.name;
                document.getElementById('meal-details').style.display = 'block';
                document.getElementById('main-meals-container').style.display = 'none';
        console.log("تفاصيل الوجبة:", meal);
        
    } catch (error) {
        console.log("حصل خطأ أثناء جلب تفاصيل الوجبة:", error);
    } finally {
        if (loadingOverlay) {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
            }, 500);
        }
    }
}

const backToMealsBtn = document.getElementById('back-to-meals-btn');
if (backToMealsBtn) {
    backToMealsBtn.addEventListener('click', () => {
        document.getElementById('meal-details').style.display = 'none';
        document.getElementById('main-meals-container').style.display = 'block';
    });
}
let currentQuery = '';
let currentNutriScore = '';
let currentCategory = '';
async function fetchProducts(query = '', barcode = '', nutriScore = '', category = '') {
    const loadingOverlay = document.getElementById('app-loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.style.display = 'flex';
        loadingOverlay.style.opacity = '1';
    }
    try {
        let url = 'https://nutriplan-api.vercel.app/products';
        let params = new URLSearchParams();

        if (query) params.append('search', query);
        if (barcode) params.append('barcode', barcode);
        if (nutriScore) params.append('nutriscore', nutriScore);
        if (category) params.append('category', category);

        if (params.toString()) {
            url += `?${params.toString()}`;
        }
        let response = await fetch(url);
        let data = await response.json();
        let products = data.results || data || [];

        displayProducts(products);
    } catch (error) {
        console.log("حصل خطأ أثناء جلب المنتجات:", error);
        if (productsGrid) {
            productsGrid.innerHTML = `<p class="text-center col-span-full text-red-500 py-4">حدث خطأ أثناء تحميل المنتجات. يجدر المحاولة لاحقاً.</p>`;
        }
        } finally {
        if (loadingOverlay) {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
            }, 500);
        }
    }
}
function displayProducts(productsArray) {
    if (!productsGrid) return;

    if (!productsArray || productsArray.length === 0) {
        productsGrid.innerHTML = `<p class="text-center col-span-full text-gray-500 py-8">لا توجد منتجات مطابقة لعملية البحث.</p>`;
        if (productsCount) productsCount.textContent = '0 منتج متاحة';
        return;
    }

    if (productsCount) {
        productsCount.textContent = `تم العثور على ${productsArray.length} منتج`;
    }

    let cardsHTML = '';
    productsArray.forEach(product => {
        const image = product.image || product.thumbnail || 'https://via.placeholder.com/300';
        const brand = product.brand || 'اسم العلامة التجارية';
        const title = product.title || product.name || 'اسم المنتج';
        const barcode = product.barcode || '';
        const weight = product.weight || 'غير محدد';
        const calories = product.calories || '0';
        const nutriScore = (product.nutriscore || 'a').toUpperCase();
        const nova = product.nova || '1';

        // القيم الغذائية المصغرة
        const protein = product.protein || '0g';
        const carbs = product.carbs || '0g';
        const fat = product.fat || '0g';
        const sugar = product.sugar || '0g';
        cardsHTML += `
            <div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-barcode="${barcode}">
                <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                    <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" src="${image}" alt="${title}" loading="lazy"/>

                    <!-- Nutri-Score Badge -->
                    <div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                        Nutri-Score ${nutriScore}
                    </div>

                    <!-- NOVA Badge -->
                    <div class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center" title="NOVA ${nova}">
                        ${nova}
                    </div>
                </div>

                <div class="p-4">
                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">${brand}</p>
                    <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">${title}</h3>

                    <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                        <span><i class="fa-solid fa-weight-scale mr-1"></i>${weight}</span>
                        <span><i class="fa-solid fa-fire mr-1"></i>${calories} kcal/100g</span>
                    </div>

                    <!-- Mini Nutrition -->
                    <div class="grid grid-cols-4 gap-1 text-center">
                        <div class="bg-emerald-50 rounded p-1.5">
                            <p class="text-xs font-bold text-emerald-700">${protein}</p>
                            <p class="text-[10px] text-gray-500">Protein</p>
                        </div>
                        <div class="bg-blue-50 rounded p-1.5">
                            <p class="text-xs font-bold text-blue-700">${carbs}</p>
                            <p class="text-[10px] text-gray-500">Carbs</p>
                        </div>
                        <div class="bg-purple-50 rounded p-1.5">
                            <p class="text-xs font-bold text-purple-700">${fat}</p>
                            <p class="text-[10px] text-gray-500">Fat</p>
                        </div>
                        <div class="bg-orange-50 rounded p-1.5">
                            <p class="text-xs font-bold text-orange-700">${sugar}</p>
                            <p class="text-[10px] text-gray-500">Sugar</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    productsGrid.innerHTML = cardsHTML;
}
if (searchProductBtn && productSearchInput) {
    searchProductBtn.addEventListener('click', () => {
        currentQuery = productSearchInput.value.trim();
        fetchProducts(currentQuery, '', currentNutriScore, currentCategory);
    });

    productSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            currentQuery = productSearchInput.value.trim();
            fetchProducts(currentQuery, '', currentNutriScore, currentCategory);
        }
    });
}
if (lookupBarcodeBtn && barcodeInput) {
    lookupBarcodeBtn.addEventListener('click', () => {
        const barcodeVal = barcodeInput.value.trim();
        if (barcodeVal) {
            fetchProducts('', barcodeVal, '', '');
        }
    });
    barcodeInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const barcodeVal = barcodeInput.value.trim();
            if (barcodeVal) {
                fetchProducts('', barcodeVal, '', '');
            }
        }
    });
}
nutriScoreFilters.forEach(btn => {
    btn.addEventListener('click', () => {
        nutriScoreFilters.forEach(b => {
            b.classList.remove('bg-emerald-600', 'text-white');
            b.classList.add('bg-gray-100', 'text-gray-700');
        });
        btn.classList.remove('bg-gray-100', 'text-gray-700');
        btn.classList.add('bg-emerald-600', 'text-white');

        currentNutriScore = btn.getAttribute('data-grade');
        fetchProducts(currentQuery, '', currentNutriScore, currentCategory);
    });
    });
    productCategoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const categoryText = btn.textContent.trim().toLowerCase();
        
        productCategoryBtns.forEach(b => b.classList.remove('ring-2', 'ring-emerald-500'));
        btn.classList.add('ring-2', 'ring-emerald-500');

        currentCategory = categoryText;
        fetchProducts(currentQuery, '', currentNutriScore, currentCategory);
    });
});
const STORAGE_KEY = 'nutriplan_food_log';

const foodLogDateEl = document.getElementById('foodlog-date');
const loggedItemsList = document.getElementById('logged-items-list');
const clearFoodLogBtn = document.getElementById('clear-foodlog');

const nutritionGoals = {
    calories: 2000,
    protein: 50,
    carbs: 250,
    fat: 65
};

function initFoodLogDate() {
    if (foodLogDateEl) {
        const options = { weekday: 'long', month: 'short', day: 'numeric' };
        const todayStr = new Date().toLocaleDateString('en-US', options);
        foodLogDateEl.textContent = todayStr;
    }
}

function getFoodLog() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error("خطأ في قراءة LocalStorage:", e);
        return [];
    }
}

function saveFoodLog(logArray) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(logArray));
    } catch (e) {
        console.error("خطأ في حفظ البيانات:", e);
    }
}

function addFoodLogItem(item) {
    const log = getFoodLog();
    log.push({
        id: Date.now(),
        name: item.name || 'وجبة جديدة',
        calories: Number(item.calories) || 0,
        protein: Number(item.protein) || 0,
        carbs: Number(item.carbs) || 0,
        fat: Number(item.fat) || 0,
        weight: item.weight || '1 وجبة'
    });
    saveFoodLog(log);
    renderFoodLog();
}
function removeFoodLogItem(id) {
    let log = getFoodLog();
    log = log.filter(item => item.id !== id);
    saveFoodLog(log);
    renderFoodLog();
}

if (clearFoodLogBtn) {
    clearFoodLogBtn.addEventListener('click', () => {
        if (confirm('هل أنت متأكد من مسح جميع عناصر سجل اليوم؟')) {
            localStorage.removeItem(STORAGE_KEY);
            renderFoodLog();
        }
    });
}

function renderFoodLog() {
    const log = getFoodLog();
    
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    log.forEach(item => {
        totalCalories += item.calories;
        totalProtein += item.protein;
        totalCarbs += item.carbs;
        totalFat += item.fat;
    });

    updateProgressBar('Calories', totalCalories, nutritionGoals.calories, 'kcal', 0);
    updateProgressBar('Protein', totalProtein, nutritionGoals.protein, 'g', 1);
    updateProgressBar('Carbs', totalCarbs, nutritionGoals.carbs, 'g', 2);
    updateProgressBar('Fat', totalFat, nutritionGoals.fat, 'g', 3);

    const loggedCountHeading = document.querySelector('#foodlog-today-section h4');
    if (loggedCountHeading) {
        loggedCountHeading.textContent = `Logged Items (${log.length})`;
    }

    if (clearFoodLogBtn) {
        clearFoodLogBtn.style.display = log.length > 0 ? 'inline-flex' : 'none';
    }

    if (!loggedItemsList) return;

    if (log.length === 0) {
        loggedItemsList.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
                <p class="font-medium">No meals logged today</p>
                <p class="text-sm">Add meals from the Meals page or scan products</p>
            </div>
        `;
        return;
    }

    let html = '';
    log.forEach(item => {
        html += `
            <div class="flex items-center justify-between bg-gray-50 p-3 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                        <i class="fa-solid fa-utensils"></i>
                    </div>
                    <div>
                        <h5 class="font-bold text-gray-900 text-sm">${item.name}</h5>
                        <p class="text-xs text-gray-500">${item.weight} • <span class="text-emerald-600 font-semibold">${item.calories} kcal</span></p>
                    </div>
                </div>

                <div class="flex items-center gap-4">
                    <div class="hidden sm:flex items-center gap-2 text-xs text-gray-600">
                        <span class="bg-blue-50 text-blue-700 px-2 py-0.5 rounded">P: ${item.protein}g</span>
                        <span class="bg-amber-50 text-amber-700 px-2 py-0.5 rounded">C: ${item.carbs}g</span>
                        <span class="bg-purple-50 text-purple-700 px-2 py-0.5 rounded">F: ${item.fat}g</span>
                    </div>
                    <button onclick="removeFoodLogItem(${item.id})" class="text-red-400 hover:text-red-600 p-1.5 transition-colors" title="حذف العنصر">
                        <i class="fa-solid fa-trash-can text-sm"></i>
                    </button>
                </div>
            </div>
        `;
    });

    loggedItemsList.innerHTML = html;
}

function updateProgressBar(nutrientName, current, max, unit, index) {
    const progressCards = document.querySelectorAll('#foodlog-today-section .grid > div');
    if (!progressCards[index]) return;

    const textSpan = progressCards[index].querySelector('.text-sm.text-gray-500');
    const bar = progressCards[index].querySelector('.rounded-full div');

    if (textSpan) {
        textSpan.textContent = `${Math.round(current)} / ${max} ${unit}`;
    }

    if (bar) {
        let percentage = (current / max) * 100;
        if (percentage > 100) percentage = 100;
        bar.style.width = `${percentage}%`;
    }
}
document.addEventListener('DOMContentLoaded', () => {
    initFoodLogDate();
    renderFoodLog();
});
getMeals();