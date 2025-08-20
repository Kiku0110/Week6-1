// 首頁 swiper
const swiper = new Swiper('.storySwiper', {
	//一個畫面顯示 2.5 個內容	
    slidesPerView:2.5,
    //每個內容之間的間隔為 24px 。
    //間隔的設置通過 JavaScript 傳遞到數據庫，然後返回並應用，而不是通過本地 CSS 設置。
	spaceBetween: 24,
    // 自動輪播跑馬燈
    autoplay:true,
    loop:true, //反覆循環
    
});

// 關於職旅 swiper
const partnerSwiper = new Swiper('.partnerSwiper', {
	//一個畫面顯示 3.5 個內容	
    slidesPerView:3.5,
    //每個內容之間的間隔為 24px 。
    //間隔的設置通過 JavaScript 傳遞到數據庫，然後返回並應用，而不是通過本地 CSS 設置。
	spaceBetween: 24,
    // 自動輪播跑馬燈
    autoplay:{
        delay:0, //自動播放不延遲
        disableOnInteraction:false // 不因使用者碰觸而停止自動播放
    },
    loop:true, //反覆循環
    speed:5000, // 輪播播放速度
});