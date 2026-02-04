import {  Component} from '@angular/core';

@Component({
    selector: 'app-svg-icons',
    template: `
    <svg display="none" width="0" height="0" class="hidden">
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="check">
        <path d="M20 6L9 17L4 12" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="arrow-left2">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-width="1.5" d="M9.57 5.93L3.5 12l6.07 6.07M20.5 12H3.67"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="arrow-left">
        <path d="M19 12H5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 19L5 12L12 5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="arrow-right">
        <path d="M5 12H19" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 5L19 12L12 19" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="arrow-down">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-width="1.5" d="M19.92 8.95l-6.52 6.52c-.77.77-2.03.77-2.8 0L4.08 8.95"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13 12" id="arrow-down-menu">
        <path d="M10.8922 4.47498L7.63217 7.73498C7.24717 8.11998 6.61717 8.11998 6.23217 7.73498L2.97217 4.47498" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" id="arrow-down-account">
        <path d="M11.62 5.22083L7.81666 9.02416C7.3675 9.47333 6.6325 9.47333 6.18333 9.02416L2.38 5.22083" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="arrow-up">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" stroke-width="1.5" d="M19.92 15.05L13.4 8.53c-.77-.77-2.03-.77-2.8 0l-6.52 6.52"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="x">
        <path d="M18 6L6 18" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6 6L18 18" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="info">
        <path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10ZM12 8v5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M11.995 16h.009" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 19" id="info-circle">
        <path d="M9 17C13.125 17 16.5 13.625 16.5 9.5C16.5 5.375 13.125 2 9 2C4.875 2 1.5 5.375 1.5 9.5C1.5 13.625 4.875 17 9 17Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M9 6.5V10.25" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8.99609 12.5H9.00283" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="alert-triangle">
        <path d="M10.29 3.86L1.81999 18C1.64536 18.3024 1.55296 18.6453 1.55198 18.9945C1.551 19.3437 1.64148 19.6871 1.81442 19.9905C1.98735 20.2939 2.23672 20.5467 2.5377 20.7239C2.83868 20.901 3.18079 20.9962 3.52999 21H20.47C20.8192 20.9962 21.1613 20.901 21.4623 20.7239C21.7633 20.5467 22.0126 20.2939 22.1856 19.9905C22.3585 19.6871 22.449 19.3437 22.448 18.9945C22.447 18.6453 22.3546 18.3024 22.18 18L13.71 3.86C13.5317 3.56611 13.2807 3.32312 12.9812 3.15448C12.6817 2.98585 12.3437 2.89725 12 2.89725C11.6563 2.89725 11.3183 2.98585 11.0188 3.15448C10.7193 3.32312 10.4683 3.56611 10.29 3.86V3.86Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 9V13" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 17H12.01" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="login">
        <path d="M15 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H15" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10 17L15 12L10 7" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M15 12H3" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="search">
        <path d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M22 22L20 20" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="user">
        <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM20.59 22c0-3.87-3.85-7-8.59-7s-8.59 3.13-8.59 7" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 19" id="trash">
        <path d="M15.75 4.98486C13.2525 4.73736 10.74 4.60986 8.235 4.60986C6.75 4.60986 5.265 4.68486 3.78 4.83486L2.25 4.98486" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6.375 4.2275L6.54 3.245C6.66 2.5325 6.75 2 8.0175 2H9.9825C11.25 2 11.3475 2.5625 11.46 3.2525L11.625 4.2275" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14.1373 7.35498L13.6498 14.9075C13.5673 16.085 13.4998 17 11.4073 17H6.5923C4.4998 17 4.4323 16.085 4.3498 14.9075L3.8623 7.35498" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.74756 12.875H10.2451" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.125 9.875H10.875" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="trash-fill">
        <path d="M21.07 5.23c-1.61-.16-3.22-.28-4.84-.37v-.01l-.22-1.3c-.15-.92-.37-2.3-2.71-2.3h-2.62c-2.33 0-2.55 1.32-2.71 2.29l-.21 1.28c-.93.06-1.86.12-2.79.21l-2.04.2c-.42.04-.72.41-.68.82.04.41.4.71.82.67l2.04-.2c5.24-.52 10.52-.32 15.82.21h.08c.38 0 .71-.29.75-.68a.766.766 0 0 0-.69-.82ZM19.23 8.14c-.24-.25-.57-.39-.91-.39H5.68c-.34 0-.68.14-.91.39-.23.25-.36.59-.34.94l.62 10.26c.11 1.52.25 3.42 3.74 3.42h6.42c3.49 0 3.63-1.89 3.74-3.42l.62-10.25c.02-.36-.11-.7-.34-.95Zm-5.57 9.61h-3.33c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h3.33c.41 0 .75.34.75.75s-.34.75-.75.75Zm.84-4h-5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h5c.41 0 .75.34.75.75s-.34.75-.75.75Z"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="heart">
        <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.90831 3.57831 8.50903 2.99871 7.05 2.99871C5.59097 2.99871 4.19169 3.57831 3.16 4.61C2.12831 5.64169 1.54871 7.04097 1.54871 8.5C1.54871 9.95903 2.12831 11.3583 3.16 12.39L4.22 13.45L12 21.23L19.78 13.45L20.84 12.39C21.351 11.8792 21.7564 11.2728 22.0329 10.6054C22.3095 9.93789 22.4518 9.22249 22.4518 8.5C22.4518 7.77751 22.3095 7.0621 22.0329 6.39464C21.7564 5.72718 21.351 5.12075 20.84 4.61V4.61Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" id="chevron-left">
        <path d="M12.5 15L7.5 10L12.5 5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <!--<symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="chevron-down">
        <path d="M6 9L12 15L18 9" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>-->
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" id="chevron-down">
        <path d="M3 4.5L6 7.5L9 4.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" id="chevron-right">
        <path d="M7.5 15L12.5 10L7.5 5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="chevron-right2">
        <path d="M6 12L10 8L6 4" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" id="chevron-up">
        <path d="M9 7.5L6 4.5L3 7.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" id="chevron-down-group">
        <path d="M9.96004 4.47518L6.70004 7.73518C6.31504 8.12018 5.68504 8.12018 5.30004 7.73518L2.04004 4.47518" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" id="chevron-up-group">
        <path d="M9.96004 7.52531L6.70004 4.26531C6.31504 3.88031 5.68504 3.88031 5.30004 4.26531L2.04004 7.52531" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="link">
        <path d="M10 13C10.4295 13.5741 10.9774 14.0492 11.6066 14.3929C12.2358 14.7367 12.9315 14.9411 13.6467 14.9923C14.3618 15.0436 15.0796 14.9404 15.7514 14.6898C16.4231 14.4392 17.0331 14.0471 17.54 13.54L20.54 10.54C21.4508 9.59699 21.9548 8.33398 21.9434 7.02299C21.932 5.71201 21.4062 4.45795 20.4791 3.53091C19.5521 2.60387 18.298 2.07802 16.987 2.06663C15.6761 2.05524 14.413 2.55921 13.47 3.47L11.75 5.18" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14 11C13.5706 10.4259 13.0227 9.95082 12.3935 9.60706C11.7643 9.2633 11.0685 9.05888 10.3534 9.00767C9.63824 8.95645 8.92044 9.05963 8.24869 9.31022C7.57693 9.5608 6.96692 9.95293 6.46003 10.46L3.46003 13.46C2.54924 14.403 2.04527 15.666 2.05666 16.977C2.06805 18.288 2.5939 19.5421 3.52094 20.4691C4.44798 21.3961 5.70204 21.922 7.01303 21.9334C8.32401 21.9448 9.58702 21.4408 10.53 20.53L12.24 18.82" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="menu">
        <path d="M3.53687 12H21.5369" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M3.53687 6H21.5369" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M3.53687 18H21.5369" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="mail">
        <path d="M4.53687 4H20.5369C21.6369 4 22.5369 4.9 22.5369 6V18C22.5369 19.1 21.6369 20 20.5369 20H4.53687C3.43687 20 2.53687 19.1 2.53687 18V6C2.53687 4.9 3.43687 4 4.53687 4Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M22.5369 6L12.5369 13L2.53687 6" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" id="chart">
        <path d="M1.5 16.5H16.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.3125 3V16.5H10.6875V3C10.6875 2.175 10.35 1.5 9.3375 1.5H8.6625C7.65 1.5 7.3125 2.175 7.3125 3Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.25 7.5V16.5H5.25V7.5C5.25 6.675 4.95 6 4.05 6H3.45C2.55 6 2.25 6.675 2.25 7.5Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.75 11.25V16.5H15.75V11.25C15.75 10.425 15.45 9.75 14.55 9.75H13.95C13.05 9.75 12.75 10.425 12.75 11.25Z" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="logout">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8.9 7.56c.31-3.6 2.16-5.07 6.21-5.07h.13c4.47 0 6.26 1.79 6.26 6.26v6.52c0 4.47-1.79 6.26-6.26 6.26h-.13c-4.02 0-5.87-1.45-6.2-4.99M15 12H3.62M5.85 8.65L2.5 12l3.35 3.35"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="log-out">
        <path d="M9.53687 21H5.53687C5.00643 21 4.49772 20.7893 4.12265 20.4142C3.74758 20.0391 3.53687 19.5304 3.53687 19V5C3.53687 4.46957 3.74758 3.96086 4.12265 3.58579C4.49772 3.21071 5.00643 3 5.53687 3H9.53687" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16.5369 17L21.5369 12L16.5369 7" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M21.5369 12H9.53687" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="rss">
        <path d="M4.46313 11C6.85008 11 9.13927 11.9482 10.8271 13.636C12.5149 15.3239 13.4631 17.6131 13.4631 20" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.46313 4C8.7066 4 12.7763 5.68571 15.7768 8.68629C18.7774 11.6869 20.4631 15.7565 20.4631 20" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M5.46313 20C6.01542 20 6.46313 19.5523 6.46313 19C6.46313 18.4477 6.01542 18 5.46313 18C4.91085 18 4.46313 18.4477 4.46313 19C4.46313 19.5523 4.91085 20 5.46313 20Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="globe">
        <path d="M12.4631 22C17.986 22 22.4631 17.5228 22.4631 12C22.4631 6.47715 17.986 2 12.4631 2C6.94029 2 2.46313 6.47715 2.46313 12C2.46313 17.5228 6.94029 22 12.4631 22Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.46313 12H22.4631" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.4631 2C14.9644 4.73835 16.3859 8.29203 16.4631 12C16.3859 15.708 14.9644 19.2616 12.4631 22C9.96185 19.2616 8.54038 15.708 8.46313 12C8.54038 8.29203 9.96185 4.73835 12.4631 2V2Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="layers">
        <path d="M12.4631 2L2.46313 7L12.4631 12L22.4631 7L12.4631 2Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.46313 17L12.4631 22L22.4631 17" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.46313 12L12.4631 17L22.4631 12" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="filter">
        <path d="M22.4631 3H2.46313L10.4631 12.46V19L14.4631 21V12.46L22.4631 3Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="pie-chart">
        <path d="M21.6731 15.89C21.037 17.3945 20.0419 18.7202 18.775 19.7513C17.5081 20.7824 16.0079 21.4874 14.4056 21.8048C12.8032 22.1221 11.1476 22.0421 9.58328 21.5718C8.019 21.1015 6.59376 20.2551 5.43215 19.1067C4.27055 17.9582 3.40795 16.5428 2.91977 14.984C2.43159 13.4251 2.3327 11.7705 2.63173 10.1646C2.93077 8.55878 3.61863 7.05063 4.63518 5.77203C5.65173 4.49343 6.96602 3.48332 8.46313 2.83" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M22.4631 12C22.4631 10.6868 22.2045 9.38642 21.7019 8.17317C21.1994 6.95991 20.4628 5.85752 19.5342 4.92893C18.6056 4.00035 17.5032 3.26375 16.29 2.7612C15.0767 2.25866 13.7764 2 12.4631 2V12H22.4631Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="bookmark">
        <path d="M19.4631 21L12.4631 16L5.46313 21V5C5.46313 4.46957 5.67385 3.96086 6.04892 3.58579C6.42399 3.21071 6.9327 3 7.46313 3H17.4631C17.9936 3 18.5023 3.21071 18.8773 3.58579C19.2524 3.96086 19.4631 4.46957 19.4631 5V21Z" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol stroke="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="bookmark-fill">
        <path d="M19.4631 21L12.4631 16L5.46313 21V5C5.46313 4.46957 5.67385 3.96086 6.04892 3.58579C6.42399 3.21071 6.9327 3 7.46313 3H17.4631C17.9936 3 18.5023 3.21071 18.8773 3.58579C19.2524 3.96086 19.4631 4.46957 19.4631 5V21Z" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 18" id="archive-tick">
        <path d="M13.1152 1.5H5.88523C4.28773 1.5 2.99023 2.805 2.99023 4.395V14.9625C2.99023 16.3125 3.95773 16.8825 5.14273 16.23L8.80273 14.1975C9.19273 13.98 9.82273 13.98 10.2052 14.1975L13.8652 16.23C15.0502 16.89 16.0177 16.32 16.0177 14.9625V4.395C16.0102 2.805 14.7127 1.5 13.1152 1.5Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="archive-tick-linear">
        <path d="M16.82 2H7.18C5.05 2 3.32 3.74 3.32 5.86v14.09c0 1.8 1.29 2.56 2.87 1.69l4.88-2.71c.52-.29 1.36-.29 1.87 0l4.88 2.71c1.58.88 2.87.12 2.87-1.69V5.86C20.68 3.74 18.95 2 16.82 2Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="m9.59 11 1.5 1.5 4-4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="calendar">
        <path d="M19.4631 4H5.46313C4.35857 4 3.46313 4.89543 3.46313 6V20C3.46313 21.1046 4.35857 22 5.46313 22H19.4631C20.5677 22 21.4631 21.1046 21.4631 20V6C21.4631 4.89543 20.5677 4 19.4631 4Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16.4631 2V6" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8.46313 2V6" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M3.46313 10H21.4631" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="more-vertical">
        <path d="M12.4631 13C13.0154 13 13.4631 12.5523 13.4631 12C13.4631 11.4477 13.0154 11 12.4631 11C11.9108 11 11.4631 11.4477 11.4631 12C11.4631 12.5523 11.9108 13 12.4631 13Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.4631 6C13.0154 6 13.4631 5.55228 13.4631 5C13.4631 4.44772 13.0154 4 12.4631 4C11.9108 4 11.4631 4.44772 11.4631 5C11.4631 5.55228 11.9108 6 12.4631 6Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.4631 20C13.0154 20 13.4631 19.5523 13.4631 19C13.4631 18.4477 13.0154 18 12.4631 18C11.9108 18 11.4631 18.4477 11.4631 19C11.4631 19.5523 11.9108 20 12.4631 20Z" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="shopping-cart">
        <g clip-path="url(#clip0_1_558)">
          <path d="M9.46313 22C10.0154 22 10.4631 21.5523 10.4631 21C10.4631 20.4477 10.0154 20 9.46313 20C8.91085 20 8.46313 20.4477 8.46313 21C8.46313 21.5523 8.91085 22 9.46313 22Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M20.4631 22C21.0154 22 21.4631 21.5523 21.4631 21C21.4631 20.4477 21.0154 20 20.4631 20C19.9108 20 19.4631 20.4477 19.4631 21C19.4631 21.5523 19.9108 22 20.4631 22Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M1.46313 1H5.46313L8.14313 14.39C8.23458 14.8504 8.48504 15.264 8.85068 15.5583C9.21632 15.8526 9.67383 16.009 10.1431 16H19.8631C20.3324 16.009 20.79 15.8526 21.1556 15.5583C21.5212 15.264 21.7717 14.8504 21.8631 14.39L23.4631 6H6.46313" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        </g>
        <defs>
          <clipPath id="clip0_1_558">
            <rect width="24" height="24" fill="white" transform="translate(0.463135)"></rect>
          </clipPath>
        </defs>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="rotate-ccw">
        <g clip-path="url(#clip0_1_689)">
          <path d="M1.46289 4V10H7.46289" stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M3.97289 15C4.62128 16.8404 5.85023 18.4202 7.47455 19.5014C9.09887 20.5826 11.0306 21.1066 12.9786 20.9945C14.9266 20.8823 16.7855 20.1402 18.275 18.8798C19.7646 17.6193 20.8041 15.909 21.2371 14.0064C21.6701 12.1037 21.473 10.112 20.6755 8.33109C19.878 6.55024 18.5234 5.07679 16.8157 4.13276C15.108 3.18873 13.1398 2.82526 11.2076 3.09711C9.27534 3.36896 7.4838 4.26142 6.10289 5.63999L1.46289 9.99999" stroke-linecap="round" stroke-linejoin="round"></path>
        </g>
        <defs>
          <clipPath id="clip0_1_689">
            <rect width="24" height="24" fill="white" transform="translate(0.462891)"></rect>
          </clipPath>
        </defs>
      </symbol>
      <!--<symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="chevrons-right">
        <path d="M13.4629 17L18.4629 12L13.4629 7" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6.46289 17L11.4629 12L6.46289 7" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="chevrons-left">
        <path d="M11.4629 17L6.46289 12L11.4629 7" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M18.4629 17L13.4629 12L18.4629 7" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>-->
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 16" id="chevrons-left">
        <path d="M9.39347 11.3333L12.7268 7.99999L9.39347 4.66666" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.72673 11.3333L8.06006 7.99999L4.72673 4.66666" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="chevrons-right">
        <path d="M7.33333 11.3333L4 7.99999L7.33333 4.66666" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 11.3333L8.66669 7.99999L12 4.66666" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="chevrons-up">
        <path d="M17.4629 11L12.4629 6L7.46289 11" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M17.4629 18L12.4629 13L7.46289 18" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="chevrons-down">
        <path d="M7.46289 13L12.4629 18L17.4629 13" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.46289 6L12.4629 11L17.4629 6" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="excel">
        <path d="M6.60575 7.21429V5.07143C6.60575 4.78727 6.71863 4.51475 6.91956 4.31381C7.12049 4.11288 7.39302 4 7.67718 4H18.3915C18.6756 4 18.9481 4.11288 19.1491 4.31381C19.35 4.51475 19.4629 4.78727 19.4629 5.07143V17.9286C19.4629 18.2127 19.35 18.4853 19.1491 18.6862C18.9481 18.8871 18.6756 19 18.3915 19H7.67718C7.39302 19 7.12049 18.8871 6.91956 18.6862C6.71863 18.4853 6.60575 18.2127 6.60575 17.9286V15.7857M6.60575 9.35714L10.8915 13.6429M6.60575 13.6429L10.8915 9.35714M5.53432 7.21429H11.9629C12.2471 7.21429 12.5196 7.32717 12.7205 7.5281C12.9214 7.72903 13.0343 8.00155 13.0343 8.28571V14.7143C13.0343 14.9984 12.9214 15.271 12.7205 15.4719C12.5196 15.6728 12.2471 15.7857 11.9629 15.7857H5.53432C5.25016 15.7857 4.97764 15.6728 4.7767 15.4719C4.57577 15.271 4.46289 14.9984 4.46289 14.7143V8.28571C4.46289 8.00155 4.57577 7.72903 4.7767 7.5281C4.97764 7.32717 5.25016 7.21429 5.53432 7.21429Z" stroke="#007C68" stroke-linecap="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="user-square">
        <path d="M12.0934 14.4135C11.5067 14.5868 10.8134 14.6668 10.0001 14.6668H6.00007C5.18674 14.6668 4.49341 14.5868 3.90674 14.4135C4.0534 12.6802 5.8334 11.3135 8.00007 11.3135C10.1667 11.3135 11.9467 12.6802 12.0934 14.4135Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10.0002 1.33301H6.00016C2.66683 1.33301 1.3335 2.66634 1.3335 5.99967V9.99967C1.3335 12.5197 2.0935 13.8997 3.90683 14.413C4.0535 12.6797 5.8335 11.313 8.00016 11.313C10.1668 11.313 11.9468 12.6797 12.0935 14.413C13.9068 13.8997 14.6668 12.5197 14.6668 9.99967V5.99967C14.6668 2.66634 13.3335 1.33301 10.0002 1.33301ZM8.00016 9.44633C6.68016 9.44633 5.6135 8.37302 5.6135 7.05302C5.6135 5.73302 6.68016 4.66634 8.00016 4.66634C9.32016 4.66634 10.3868 5.73302 10.3868 7.05302C10.3868 8.37302 9.32016 9.44633 8.00016 9.44633Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10.3866 7.05367C10.3866 8.37367 9.31995 9.44698 7.99995 9.44698C6.67995 9.44698 5.61328 8.37367 5.61328 7.05367C5.61328 5.73367 6.67995 4.66699 7.99995 4.66699C9.31995 4.66699 10.3866 5.73367 10.3866 7.05367Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="layer2">
        <path d="M8.67318 1.94688L12.6065 3.69354C13.7399 4.19354 13.7399 5.02021 12.6065 5.52021L8.67318 7.26688C8.22652 7.46688 7.49318 7.46688 7.04652 7.26688L3.11318 5.52021C1.97985 5.02021 1.97985 4.19354 3.11318 3.69354L7.04652 1.94688C7.49318 1.74687 8.22652 1.74687 8.67318 1.94688Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2 7.33301C2 7.89301 2.42 8.53967 2.93333 8.76634L7.46 10.7797C7.80667 10.933 8.2 10.933 8.54 10.7797L13.0667 8.76634C13.58 8.53967 14 7.89301 14 7.33301" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2 10.667C2 11.287 2.36667 11.847 2.93333 12.1003L7.46 14.1137C7.80667 14.267 8.2 14.267 8.54 14.1137L13.0667 12.1003C13.6333 11.847 14 11.287 14 10.667" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 16" id="building">
        <path d="M1.6665 14.667H16.3332" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14.1865 14.6735V11.7002" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14.2001 7.25977C13.3867 7.25977 12.7334 7.91311 12.7334 8.72644V10.2397C12.7334 11.0531 13.3867 11.7064 14.2001 11.7064C15.0134 11.7064 15.6667 11.0531 15.6667 10.2397V8.72644C15.6667 7.91311 15.0134 7.25977 14.2001 7.25977Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.3999 14.6668V4.02018C2.3999 2.68018 3.0666 2.00684 4.39327 2.00684H8.54659C9.87326 2.00684 10.5332 2.68018 10.5332 4.02018V14.6668" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.8667 5.5H8.16671" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.8667 8H8.16671" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6.5 14.667V12.167" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="sticker">
        <path d="M14.6202 8.57351C14.6068 8.70018 14.5868 8.82018 14.5535 8.94018C13.8602 8.35351 12.9602 8.00018 11.9802 8.00018C9.77349 8.00018 7.98016 9.79351 7.98016 12.0002C7.98016 12.9802 8.33349 13.8802 8.92016 14.5735C8.80016 14.6068 8.68016 14.6268 8.55349 14.6402C7.98682 14.6935 7.40682 14.6668 6.80682 14.5668C4.06682 14.1002 1.86016 11.8802 1.40682 9.13351C0.653489 4.56684 4.54682 0.673509 9.11349 1.42684C11.8602 1.88018 14.0802 4.08684 14.5468 6.82684C14.6468 7.42684 14.6735 8.00684 14.6202 8.57351Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14.5533 8.94C14.46 9.26667 14.2866 9.56 14.04 9.80667L9.78665 14.06C9.53998 14.3067 9.24665 14.48 8.91998 14.5733C8.33331 13.88 7.97998 12.98 7.97998 12C7.97998 9.79333 9.77331 8 11.98 8C12.96 8 13.86 8.35333 14.5533 8.94Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="activity">
        <path d="M6.00016 14.6663H10.0002C13.3335 14.6663 14.6668 13.333 14.6668 9.99967V5.99967C14.6668 2.66634 13.3335 1.33301 10.0002 1.33301H6.00016C2.66683 1.33301 1.3335 2.66634 1.3335 5.99967V9.99967C1.3335 13.333 2.66683 14.6663 6.00016 14.6663Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.88672 9.65984L6.47339 7.59984C6.70005 7.30651 7.12005 7.25318 7.41339 7.47984L8.63339 8.43984C8.92672 8.66651 9.34672 8.61318 9.57339 8.32651L11.1134 6.33984" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="money">
        <path d="M11.3335 13.6663H4.66683C2.66683 13.6663 1.3335 12.6663 1.3335 10.333V5.66634C1.3335 3.33301 2.66683 2.33301 4.66683 2.33301H11.3335C13.3335 2.33301 14.6668 3.33301 14.6668 5.66634V10.333C14.6668 12.6663 13.3335 13.6663 11.3335 13.6663Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8 10C9.10457 10 10 9.10457 10 8C10 6.89543 9.10457 6 8 6C6.89543 6 6 6.89543 6 8C6 9.10457 6.89543 10 8 10Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M3.6665 6.33301V9.66634" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.3335 6.33301V9.66634" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="calendar2">
        <path d="M5.3335 1.33301V3.33301" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10.6665 1.33301V3.33301" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.3335 6.05957H13.6668" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14 5.66634V11.333C14 13.333 13 14.6663 10.6667 14.6663H5.33333C3 14.6663 2 13.333 2 11.333V5.66634C2 3.66634 3 2.33301 5.33333 2.33301H10.6667C13 2.33301 14 3.66634 14 5.66634Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10.463 9.13314H10.469" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10.463 11.1331H10.469" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.99715 9.13314H8.00314" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.99715 11.1331H8.00314" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M5.52938 9.13314H5.53537" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M5.52938 11.1331H5.53537" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 17" id="document-text">
        <path d="M14.6668 7.16634V10.4997C14.6668 13.833 13.3335 15.1663 10.0002 15.1663H6.00016C2.66683 15.1663 1.3335 13.833 1.3335 10.4997V6.49967C1.3335 3.16634 2.66683 1.83301 6.00016 1.83301H9.3335" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14.6668 7.16634H12.0002C10.0002 7.16634 9.3335 6.49967 9.3335 4.49967V1.83301L14.6668 7.16634Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.6665 9.16699H8.6665" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.6665 11.833H7.33317" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="pdf">
        <path d="M5.81855 3.35566C5.59082 3.58338 5.46289 3.89224 5.46289 4.21429V18.7857C5.46289 19.1078 5.59082 19.4166 5.81855 19.6443C6.04627 19.8721 6.35513 20 6.67718 20H18.82C19.1421 20 19.4509 19.8721 19.6787 19.6443C19.9064 19.4166 20.0343 19.1078 20.0343 18.7857V4.21429C20.0343 3.89224 19.9064 3.58338 19.6787 3.35566C19.4509 3.12793 19.1421 3 18.82 3H6.67718C6.35513 3 6.04627 3.12793 5.81855 3.35566Z" stroke="#F7525F"></path>
        <path d="M8.35866 16.0662C8.13776 15.9779 7.95979 15.8072 7.86226 15.5902C7.64126 15.1505 7.71493 14.7108 7.95293 14.3413C8.17733 13.9934 8.54906 13.6976 8.96953 13.4494C9.50212 13.1473 10.0651 12.9023 10.6491 12.7184C11.1027 11.903 11.5047 11.0601 11.8527 10.1944C11.6446 9.72159 11.4815 9.2302 11.3654 8.72678C11.2679 8.27345 11.2305 7.82465 11.3133 7.43931C11.3983 7.03811 11.6238 6.67771 12.0499 6.50658C12.2675 6.41931 12.5033 6.37058 12.7322 6.41931C12.8474 6.44383 12.9556 6.49367 13.0491 6.56522C13.1426 6.63677 13.219 6.72823 13.2728 6.83298C13.3725 7.01885 13.4088 7.23645 13.4167 7.44271C13.4247 7.65465 13.4031 7.89038 13.3635 8.13858C13.2683 8.71658 13.0575 9.42378 12.7741 10.1718C13.0868 10.8405 13.4585 11.4799 13.8848 12.0826C14.3892 12.0427 14.8966 12.0618 15.3967 12.1392C15.8092 12.2129 16.2285 12.3602 16.4847 12.6662C16.6207 12.8294 16.7034 13.0289 16.7113 13.2533C16.7193 13.4709 16.6581 13.6862 16.5549 13.8914C16.4656 14.0815 16.3271 14.2442 16.1537 14.3628C15.9824 14.4746 15.7801 14.5294 15.5757 14.5192C15.2006 14.5034 14.8345 14.2971 14.5183 14.0466C14.1339 13.7287 13.7874 13.3674 13.4859 12.97C12.7194 13.0569 11.9621 13.2109 11.2226 13.4301C10.8835 14.0308 10.4966 14.6031 10.0655 15.1414C9.73679 15.5381 9.37639 15.8838 9.01599 16.0334C8.80892 16.1271 8.57404 16.1388 8.35866 16.0662ZM9.92153 13.9118C9.73339 13.9979 9.55886 14.0886 9.40133 14.1815C9.02959 14.4014 8.78819 14.6156 8.66806 14.8014C8.56153 14.9658 8.55926 15.0848 8.62273 15.2106C8.63406 15.2355 8.64539 15.2514 8.65219 15.2604C8.66571 15.2568 8.67896 15.2523 8.69186 15.2468C8.84713 15.1834 9.09419 14.9805 9.41153 14.5986C9.592 14.3776 9.76218 14.1484 9.92153 13.9118ZM11.7802 12.4044C12.1586 12.316 12.5405 12.2431 12.9249 12.1857C12.7184 11.87 12.5256 11.5455 12.3469 11.2133C12.1691 11.6152 11.9802 12.012 11.7802 12.4033V12.4044ZM14.5523 12.9144C14.7223 13.098 14.8878 13.2544 15.0453 13.3791C15.3173 13.5944 15.5066 13.6658 15.6097 13.6692C15.6373 13.6729 15.6653 13.6669 15.6891 13.6522C15.7362 13.615 15.7729 13.5662 15.7956 13.5106C15.8359 13.4415 15.8588 13.3638 15.8625 13.2839C15.8618 13.2573 15.8513 13.2318 15.833 13.2125C15.7741 13.1422 15.6063 13.0402 15.2459 12.9756C15.0167 12.9373 14.7847 12.9172 14.5523 12.9156V12.9144ZM12.297 8.94098C12.3924 8.6333 12.4681 8.31987 12.5237 8.00258C12.5588 7.78951 12.5724 7.61385 12.5667 7.47558C12.567 7.3993 12.5548 7.32348 12.5305 7.25118C12.4738 7.2582 12.4184 7.27347 12.3661 7.29651C12.2675 7.33618 12.1871 7.41665 12.144 7.61725C12.0987 7.83485 12.11 8.14878 12.1961 8.54885C12.2233 8.67465 12.2573 8.80611 12.2981 8.94098H12.297Z" fill="#F7525F"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="minus">
        <path d="M5.46289 12H19.4629" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="settings">
        <g clip-path="url(#clip0_1_645)">
          <path d="M12.4629 15C14.1197 15 15.4629 13.6569 15.4629 12C15.4629 10.3431 14.1197 9 12.4629 9C10.806 9 9.46289 10.3431 9.46289 12C9.46289 13.6569 10.806 15 12.4629 15Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M19.8629 15C19.7298 15.3016 19.6901 15.6362 19.7489 15.9606C19.8077 16.285 19.9624 16.5843 20.1929 16.82L20.2529 16.88C20.4388 17.0657 20.5864 17.2863 20.687 17.5291C20.7877 17.7719 20.8395 18.0322 20.8395 18.295C20.8395 18.5578 20.7877 18.8181 20.687 19.0609C20.5864 19.3037 20.4388 19.5243 20.2529 19.71C20.0671 19.896 19.8466 20.0435 19.6038 20.1441C19.361 20.2448 19.1007 20.2966 18.8379 20.2966C18.5751 20.2966 18.3148 20.2448 18.072 20.1441C17.8292 20.0435 17.6086 19.896 17.4229 19.71L17.3629 19.65C17.1272 19.4195 16.8279 19.2648 16.5035 19.206C16.1791 19.1472 15.8445 19.1869 15.5429 19.32C15.2471 19.4468 14.9949 19.6572 14.8172 19.9255C14.6395 20.1938 14.5442 20.5082 14.5429 20.83V21C14.5429 21.5304 14.3322 22.0391 13.9571 22.4142C13.582 22.7893 13.0733 23 12.5429 23C12.0125 23 11.5038 22.7893 11.1287 22.4142C10.7536 22.0391 10.5429 21.5304 10.5429 21V20.91C10.5351 20.579 10.428 20.258 10.2354 19.9887C10.0428 19.7194 9.77363 19.5143 9.46289 19.4C9.16127 19.2669 8.8267 19.2272 8.5023 19.286C8.17791 19.3448 7.87857 19.4995 7.64289 19.73L7.58289 19.79C7.39714 19.976 7.17657 20.1235 6.93377 20.2241C6.69097 20.3248 6.43072 20.3766 6.16789 20.3766C5.90506 20.3766 5.64481 20.3248 5.40201 20.2241C5.15921 20.1235 4.93864 19.976 4.75289 19.79C4.56694 19.6043 4.41942 19.3837 4.31877 19.1409C4.21812 18.8981 4.16632 18.6378 4.16632 18.375C4.16632 18.1122 4.21812 17.8519 4.31877 17.6091C4.41942 17.3663 4.56694 17.1457 4.75289 16.96L4.81289 16.9C5.04343 16.6643 5.19808 16.365 5.2569 16.0406C5.31571 15.7162 5.27601 15.3816 5.14289 15.08C5.01613 14.7842 4.80565 14.532 4.53736 14.3543C4.26907 14.1766 3.95468 14.0813 3.63289 14.08H3.46289C2.93246 14.08 2.42375 13.8693 2.04868 13.4942C1.6736 13.1191 1.46289 12.6104 1.46289 12.08C1.46289 11.5496 1.6736 11.0409 2.04868 10.6658C2.42375 10.2907 2.93246 10.08 3.46289 10.08H3.55289C3.88388 10.0723 4.2049 9.96512 4.47419 9.77251C4.74348 9.5799 4.94861 9.31074 5.06289 9C5.19601 8.69838 5.23571 8.36381 5.1769 8.03941C5.11808 7.71502 4.96343 7.41568 4.73289 7.18L4.67289 7.12C4.48694 6.93425 4.33942 6.71368 4.23877 6.47088C4.13812 6.22808 4.08632 5.96783 4.08632 5.705C4.08632 5.44217 4.13812 5.18192 4.23877 4.93912C4.33942 4.69632 4.48694 4.47575 4.67289 4.29C4.85864 4.10405 5.07921 3.95653 5.32201 3.85588C5.56481 3.75523 5.82506 3.70343 6.08789 3.70343C6.35072 3.70343 6.61098 3.75523 6.85377 3.85588C7.09657 3.95653 7.31714 4.10405 7.50289 4.29L7.56289 4.35C7.79857 4.58054 8.09791 4.73519 8.4223 4.794C8.7467 4.85282 9.08127 4.81312 9.38289 4.68H9.46289C9.75866 4.55324 10.0109 4.34276 10.1886 4.07447C10.3663 3.80618 10.4616 3.49179 10.4629 3.17V3C10.4629 2.46957 10.6736 1.96086 11.0487 1.58579C11.4238 1.21071 11.9325 1 12.4629 1C12.9933 1 13.502 1.21071 13.8771 1.58579C14.2522 1.96086 14.4629 2.46957 14.4629 3V3.09C14.4642 3.41179 14.5595 3.72618 14.7372 3.99447C14.9149 4.26276 15.1671 4.47324 15.4629 4.6C15.7645 4.73312 16.0991 4.77282 16.4235 4.714C16.7479 4.65519 17.0472 4.50054 17.2829 4.27L17.3429 4.21C17.5286 4.02405 17.7492 3.87653 17.992 3.77588C18.2348 3.67523 18.4951 3.62343 18.7579 3.62343C19.0207 3.62343 19.281 3.67523 19.5238 3.77588C19.7666 3.87653 19.9871 4.02405 20.1729 4.21C20.3588 4.39575 20.5064 4.61632 20.607 4.85912C20.7077 5.10192 20.7595 5.36217 20.7595 5.625C20.7595 5.88783 20.7077 6.14808 20.607 6.39088C20.5064 6.63368 20.3588 6.85425 20.1729 7.04L20.1129 7.1C19.8824 7.33568 19.7277 7.63502 19.6689 7.95941C19.6101 8.28381 19.6498 8.61838 19.7829 8.92V9C19.9097 9.29577 20.1201 9.54802 20.3884 9.72569C20.6567 9.90337 20.9711 9.99872 21.2929 10H21.4629C21.9933 10 22.502 10.2107 22.8771 10.5858C23.2522 10.9609 23.4629 11.4696 23.4629 12C23.4629 12.5304 23.2522 13.0391 22.8771 13.4142C22.502 13.7893 21.9933 14 21.4629 14H21.3729C21.0511 14.0013 20.7367 14.0966 20.4684 14.2743C20.2001 14.452 19.9897 14.7042 19.8629 15V15Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        </g>
        <defs>
          <clipPath id="clip0_1_645">
            <rect width="24" height="24" fill="white" transform="translate(0.462891)"></rect>
          </clipPath>
        </defs>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="plus">
        <path d="M4 8H12" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8 12V4" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="folder-plus">
        <path d="M22.4629 19C22.4629 19.5304 22.2522 20.0391 21.8771 20.4142C21.502 20.7893 20.9933 21 20.4629 21H4.46289C3.93246 21 3.42375 20.7893 3.04868 20.4142C2.6736 20.0391 2.46289 19.5304 2.46289 19V5C2.46289 4.46957 2.6736 3.96086 3.04868 3.58579C3.42375 3.21071 3.93246 3 4.46289 3H9.46289L11.4629 6H20.4629C20.9933 6 21.502 6.21071 21.8771 6.58579C22.2522 6.96086 22.4629 7.46957 22.4629 8V19Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.4629 11V17" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M9.46289 14H15.4629" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="save">
        <path d="M19.4629 21H5.46289C4.93246 21 4.42375 20.7893 4.04868 20.4142C3.6736 20.0391 3.46289 19.5304 3.46289 19V5C3.46289 4.46957 3.6736 3.96086 4.04868 3.58579C4.42375 3.21071 4.93246 3 5.46289 3H16.4629L21.4629 8V19C21.4629 19.5304 21.2522 20.0391 20.8771 20.4142C20.502 20.7893 19.9933 21 19.4629 21Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M17.4629 21V13H7.46289V21" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.46289 3V8H15.4629" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="clock-1">
        <path d="M12.4629 22C17.9857 22 22.4629 17.5228 22.4629 12C22.4629 6.47715 17.9857 2 12.4629 2C6.94004 2 2.46289 6.47715 2.46289 12C2.46289 17.5228 6.94004 22 12.4629 22Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.4629 6V12L16.4629 14" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="add-circle">
        <path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10ZM8 12h8M12 16V8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="close-circle-fill">
        <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2Zm3.36 12.3c.29.29.29.77 0 1.06-.15.15-.34.22-.53.22s-.38-.07-.53-.22l-2.3-2.3-2.3 2.3c-.15.15-.34.22-.53.22s-.38-.07-.53-.22a.754.754 0 0 1 0-1.06l2.3-2.3-2.3-2.3a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l2.3 2.3 2.3-2.3c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-2.3 2.3 2.3 2.3Z"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="close-circle-fill-sp">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12ZM12 9.87596L8.81394 6.6899C8.2274 6.10337 7.27644 6.10337 6.6899 6.6899C6.10337 7.27644 6.10337 8.2274 6.6899 8.81394L9.87596 12L6.6899 15.1861C6.10337 15.7726 6.10337 16.7236 6.6899 17.3101C7.27644 17.8966 8.2274 17.8966 8.81394 17.3101L12 14.124L15.1861 17.3101C15.7726 17.8966 16.7236 17.8966 17.3101 17.3101C17.8966 16.7236 17.8966 15.7726 17.3101 15.1861L14.124 12L17.3101 8.81394C17.8966 8.2274 17.8966 7.27644 17.3101 6.6899C16.7236 6.10337 15.7726 6.10337 15.1861 6.6899L12 9.87596Z"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" id="close-circle">
        <path d="M10.0003 18.3327C14.5837 18.3327 18.3337 14.5827 18.3337 9.99935C18.3337 5.41602 14.5837 1.66602 10.0003 1.66602C5.41699 1.66602 1.66699 5.41602 1.66699 9.99935C1.66699 14.5827 5.41699 18.3327 10.0003 18.3327Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.6416 12.3592L12.3583 7.64258" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.3583 12.3592L7.6416 7.64258" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="tick-circle-fill">
        <path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2Zm4.78 7.7-5.67 5.67a.75.75 0 0 1-1.06 0l-2.83-2.83a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l2.3 2.3 5.14-5.14c.29-.29.77-.29 1.06 0 .29.29.29.76 0 1.06Z"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="tick-circle-fill-sp">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24ZM7.56066 10.9393L10.5 13.8787L16.4393 7.93934C17.0251 7.35355 17.9749 7.35355 18.5607 7.93934C19.1464 8.52513 19.1464 9.47487 18.5607 10.0607L11.5607 17.0607C10.9749 17.6464 10.0251 17.6464 9.43934 17.0607L5.43934 13.0607C4.85355 12.4749 4.85355 11.5251 5.43934 10.9393C6.02513 10.3536 6.97487 10.3536 7.56066 10.9393Z"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="archive-add">
        <path d="M14.5 10.65h-5M12 8.21v5" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16.82 2H7.18C5.05 2 3.32 3.74 3.32 5.86v14.09c0 1.8 1.29 2.56 2.87 1.69l4.88-2.71c.52-.29 1.36-.29 1.87 0l4.88 2.71c1.58.88 2.87.12 2.87-1.69V5.86C20.68 3.74 18.95 2 16.82 2Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="square-fill-sp">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M2 0H14C15.1046 0 16 0.89543 16 2V14C16 15.1046 15.1046 16 14 16H2C0.89543 16 0 15.1046 0 14V2C0 0.89543 0.89543 0 2 0zM2 2V14H14V2H2z"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="tick-square-fill-sp">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M21 0H3C1.34315 0 0 1.34315 0 3V21C0 22.6569 1.34315 24 3 24H21C22.6569 24 24 22.6569 24 21V3C24 1.34315 22.6569 0 21 0ZM7.06066 10.9393L10 13.8787L16.9393 6.93934C17.5251 6.35355 18.4749 6.35355 19.0607 6.93934C19.6464 7.52513 19.6464 8.47487 19.0607 9.06066L11.0607 17.0607C10.4749 17.6464 9.52513 17.6464 8.93934 17.0607L4.93934 13.0607C4.35355 12.4749 4.35355 11.5251 4.93934 10.9393C5.52513 10.3536 6.47487 10.3536 7.06066 10.9393Z"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 19" id="tick-square">
        <path d="M6.75 17H11.25C15 17 16.5 15.5 16.5 11.75V7.25C16.5 3.5 15 2 11.25 2H6.75C3 2 1.5 3.5 1.5 7.25V11.75C1.5 15.5 3 17 6.75 17Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M5.8125 9.49994L7.935 11.6224L12.1875 7.37744" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="minus-square">
        <path d="M8 12h8M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="add-square">
        <path d="M8 12H16" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 16V8" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="tick-square-fill">
        <path d="M16.19 2H7.81C4.17 2 2 4.17 2 7.81v8.37C2 19.83 4.17 22 7.81 22h8.37c3.64 0 5.81-2.17 5.81-5.81V7.81C22 4.17 19.83 2 16.19 2Zm.59 7.7-5.67 5.67a.75.75 0 0 1-1.06 0l-2.83-2.83a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l2.3 2.3 5.14-5.14c.29-.29.77-.29 1.06 0 .29.29.29.76 0 1.06Z"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="share-2">
        <path d="M18.4629 8C20.1197 8 21.4629 6.65685 21.4629 5C21.4629 3.34315 20.1197 2 18.4629 2C16.806 2 15.4629 3.34315 15.4629 5C15.4629 6.65685 16.806 8 18.4629 8Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M6.46289 15C8.11974 15 9.46289 13.6569 9.46289 12C9.46289 10.3431 8.11974 9 6.46289 9C4.80604 9 3.46289 10.3431 3.46289 12C3.46289 13.6569 4.80604 15 6.46289 15Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M18.4629 22C20.1197 22 21.4629 20.6569 21.4629 19C21.4629 17.3431 20.1197 16 18.4629 16C16.806 16 15.4629 17.3431 15.4629 19C15.4629 20.6569 16.806 22 18.4629 22Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M9.05289 13.51L15.8829 17.49" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M15.8729 6.50999L9.05289 10.49" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="trending-up">
        <g clip-path="url(#clip0_1_696)">
          <path d="M23.4629 6L13.9629 15.5L8.96289 10.5L1.46289 18" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
          <path d="M17.4629 6H23.4629V12" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        </g>
        <defs>
          <clipPath id="clip0_1_696">
            <rect width="24" height="24" fill="white" transform="translate(0.462891)"></rect>
          </clipPath>
        </defs>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="eraser">
        <path d="M9 22H21" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.90997 17.58L6.41998 21.09C7.58998 22.26 9.49997 22.26 10.66 21.09L21.09 10.66C22.26 9.48997 22.26 7.57997 21.09 6.41997L17.58 2.90997C16.41 1.73997 14.5 1.73997 13.34 2.90997L2.90997 13.34C1.73997 14.5 1.73997 16.41 2.90997 17.58Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.12012 9.13L14.8701 16.88" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M3.52002 17.66L9.16998 12" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6.34009 20.49L12.0001 14.83" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="circle-fill-sp">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8C16 12.4183 12.4183 16 8 16zM8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14z"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="minus-circle">
        <path d="M12.4629 22C17.9857 22 22.4629 17.5228 22.4629 12C22.4629 6.47715 17.9857 2 12.4629 2C6.94004 2 2.46289 6.47715 2.46289 12C2.46289 17.5228 6.94004 22 12.4629 22Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8.46289 12H16.4629" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="newBadge">
        <circle cx="12.4629" cy="12" r="3" fill="#F7525F"></circle>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 19" id="back-square">
        <path d="M6.75 17H11.25C15 17 16.5 15.5 16.5 11.75V7.25C16.5 3.5 15 2 11.25 2H6.75C3 2 1.5 3.5 1.5 7.25V11.75C1.5 15.5 3 17 6.75 17Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6.7498 12.035H10.4398C11.7148 12.035 12.7498 11 12.7498 9.72504C12.7498 8.45004 11.7148 7.41504 10.4398 7.41504H5.3623" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6.4275 8.57734L5.25 7.39234L6.4275 6.21484" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="percent">
        <path d="M19.4629 5L5.46289 19" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6.96289 9C8.3436 9 9.46289 7.88071 9.46289 6.5C9.46289 5.11929 8.3436 4 6.96289 4C5.58218 4 4.46289 5.11929 4.46289 6.5C4.46289 7.88071 5.58218 9 6.96289 9Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M17.9629 20C19.3436 20 20.4629 18.8807 20.4629 17.5C20.4629 16.1193 19.3436 15 17.9629 15C16.5822 15 15.4629 16.1193 15.4629 17.5C15.4629 18.8807 16.5822 20 17.9629 20Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="Bubbels">
        <path d="M21.9629 12.5C21.9629 15.2614 19.7243 17.5 16.9629 17.5C14.2015 17.5 11.9629 15.2614 11.9629 12.5C11.9629 9.73858 14.2015 7.5 16.9629 7.5C19.7243 7.5 21.9629 9.73858 21.9629 12.5Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8.96288 12.5C8.96288 14.1569 7.61973 15.5 5.96288 15.5C4.30602 15.5 2.96288 14.1569 2.96288 12.5C2.96288 10.8431 4.30602 9.5 5.96288 9.5C7.61973 9.5 8.96288 10.8431 8.96288 12.5Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="download">
        <path d="M21.2905 15V19C21.2905 19.5304 21.0798 20.0391 20.7047 20.4142C20.3296 20.7893 19.8209 21 19.2905 21H5.29047C4.76003 21 4.25133 20.7893 3.87625 20.4142C3.50118 20.0391 3.29047 19.5304 3.29047 19V15" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.29047 10L12.2905 15L17.2905 10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.2905 15V3" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="market-map">
        <path d="M10.846 3H5.17936C4.67839 3 4.19794 3.21071 3.84371 3.58579C3.48947 3.96086 3.29047 4.46957 3.29047 5V19C3.29047 19.5304 3.48947 20.0391 3.84371 20.4142C4.19794 20.7893 4.67839 21 5.17936 21H10.846M10.846 3H18.4016C18.9025 3 19.383 3.21071 19.7372 3.58579C20.0915 3.96086 20.2905 4.46957 20.2905 5V14M10.846 3V14M10.846 21V14M10.846 21H18.4016C18.9025 21 19.383 20.7893 19.7372 20.4142C20.0915 20.0391 20.2905 19.5304 20.2905 19V14M10.846 14H20.2905" stroke="#323E54"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="live">
        <path d="M12.0004 22C17.5233 22 22.0004 17.5228 22.0004 12C22.0004 6.47715 17.5233 2 12.0004 2C6.47758 2 2.00043 6.47715 2.00043 12C2.00043 17.5228 6.47758 22 12.0004 22Z" stroke="#00A97F" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.0004 17C14.7619 17 17.0004 14.7614 17.0004 12C17.0004 9.23858 14.7619 7 12.0004 7C9.239 7 7.00043 9.23858 7.00043 12C7.00043 14.7614 9.239 17 12.0004 17Z" fill="#00A97F"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 24" id="grid">
        <path d="M10.1724 3H3.17242V10H10.1724V3Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M21.1724 3H14.1724V10H21.1724V3Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M21.1724 14H14.1724V21H21.1724V14Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10.1724 14H3.17242V21H10.1724V14Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 13" id="star">
        <path d="M6.86495 2.25482L7.74495 4.01482C7.86495 4.25982 8.18495 4.49482 8.45495 4.53982L10.05 4.80482C11.07 4.97482 11.31 5.71482 10.575 6.44482L9.33495 7.68482C9.12495 7.89482 9.00995 8.29982 9.07495 8.58982L9.42995 10.1248C9.70995 11.3398 9.06495 11.8098 7.98995 11.1748L6.49495 10.2898C6.22495 10.1298 5.77995 10.1298 5.50495 10.2898L4.00995 11.1748C2.93995 11.8098 2.28995 11.3348 2.56995 10.1248L2.92495 8.58982C2.98995 8.29982 2.87495 7.89482 2.66495 7.68482L1.42495 6.44482C0.694954 5.71482 0.929955 4.97482 1.94995 4.80482L3.54495 4.53982C3.80995 4.49482 4.12995 4.25982 4.24995 4.01482L5.12995 2.25482C5.60995 1.29982 6.38995 1.29982 6.86495 2.25482Z" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 19" id="edit">
        <path d="M8.25 2H6.75C3 2 1.5 3.5 1.5 7.25V11.75C1.5 15.5 3 17 6.75 17H11.25C15 17 16.5 15.5 16.5 11.75V10.25" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.0299 2.76495L6.11991 8.67495C5.89491 8.89995 5.66991 9.34245 5.62491 9.66495L5.30241 11.9224C5.18241 12.7399 5.75991 13.3099 6.57741 13.1974L8.83491 12.8749C9.14991 12.8299 9.59241 12.6049 9.82491 12.3799L15.7349 6.46995C16.7549 5.44995 17.2349 4.26495 15.7349 2.76495C14.2349 1.26495 13.0499 1.74495 12.0299 2.76495Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M11.1826 3.6123C11.6851 5.4048 13.0876 6.8073 14.8876 7.3173" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 19" id="edit-title">
        <path d="M8.25 2H6.75C3 2 1.5 3.5 1.5 7.25V11.75C1.5 15.5 3 17 6.75 17H11.25C15 17 16.5 15.5 16.5 11.75V10.25" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.0304 2.76592L6.1204 8.67592C5.8954 8.90092 5.6704 9.34342 5.6254 9.66592L5.3029 11.9234C5.1829 12.7409 5.7604 13.3109 6.5779 13.1984L8.8354 12.8759C9.1504 12.8309 9.5929 12.6059 9.8254 12.3809L15.7354 6.47092C16.7554 5.45092 17.2354 4.26592 15.7354 2.76592C14.2354 1.26592 13.0504 1.74592 12.0304 2.76592Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M11.1826 3.61328C11.6851 5.40578 13.0876 6.80828 14.8876 7.31828" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="edit2">
        <path d="m13.26 3.6-8.21 8.69c-.31.33-.61.98-.67 1.43l-.37 3.24c-.13 1.17.71 1.97 1.87 1.77l3.22-.55c.45-.08 1.08-.41 1.39-.75l8.21-8.69c1.42-1.5 2.06-3.21-.15-5.3-2.2-2.07-3.87-1.34-5.29.16Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M11.89 5.05a6.126 6.126 0 0 0 5.45 5.15M3 22h18" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 19" id="edit2-title">
        <path d="M9.94501 3.19992L3.78751 9.71742C3.55501 9.96492 3.33001 10.4524 3.28501 10.7899L3.00751 13.2199C2.91001 14.0974 3.54001 14.6974 4.41001 14.5474L6.82501 14.1349C7.16251 14.0749 7.63501 13.8274 7.86751 13.5724L14.025 7.05492C15.09 5.92992 15.57 4.64742 13.9125 3.07992C12.2625 1.52742 11.01 2.07492 9.94501 3.19992Z" stroke-width="1.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8.91748 4.2876C9.23998 6.3576 10.92 7.9401 13.005 8.1501" stroke-width="1.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.25 17H15.75" stroke-width="1.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 19" id="edit-2">
        <path d="M9.94501 3.19992L3.78751 9.71742C3.55501 9.96492 3.33001 10.4524 3.28501 10.7899L3.00751 13.2199C2.91001 14.0974 3.54001 14.6974 4.41001 14.5474L6.82501 14.1349C7.16251 14.0749 7.63501 13.8274 7.86751 13.5724L14.025 7.05492C15.09 5.92992 15.57 4.64742 13.9125 3.07992C12.2625 1.52742 11.01 2.07492 9.94501 3.19992Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8.91748 4.2876C9.23998 6.3576 10.92 7.9401 13.005 8.1501" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.25 17H15.75" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="edit-3">
        <path d="M12 20H21" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16.5 3.50001C16.8978 3.10219 17.4374 2.87869 18 2.87869C18.2786 2.87869 18.5544 2.93356 18.8118 3.04017C19.0692 3.14677 19.303 3.30303 19.5 3.50001C19.697 3.697 19.8532 3.93085 19.9598 4.18822C20.0665 4.44559 20.1213 4.72144 20.1213 5.00001C20.1213 5.27859 20.0665 5.55444 19.9598 5.81181C19.8532 6.06918 19.697 6.30303 19.5 6.50001L7 19L3 20L4 16L16.5 3.50001Z" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="eye">
        <path d="M15.58 12c0 1.98-1.6 3.58-3.58 3.58S8.42 13.98 8.42 12s1.6-3.58 3.58-3.58 3.58 1.6 3.58 3.58Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 20.27c3.53 0 6.82-2.08 9.11-5.68.9-1.41.9-3.78 0-5.19-2.29-3.6-5.58-5.68-9.11-5.68-3.53 0-6.82 2.08-9.11 5.68-.9 1.41-.9 3.78 0 5.19 2.29 3.6 5.58 5.68 9.11 5.68Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="eye-slash">
        <path d="m14.53 9.47-5.06 5.06a3.576 3.576 0 1 1 5.06-5.06Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M17.82 5.77C16.07 4.45 14.07 3.73 12 3.73c-3.53 0-6.82 2.08-9.11 5.68-.9 1.41-.9 3.78 0 5.19.79 1.24 1.71 2.31 2.71 3.17M8.42 19.53c1.14.48 2.35.74 3.58.74 3.53 0 6.82-2.08 9.11-5.68.9-1.41.9-3.78 0-5.19-.33-.52-.69-1.01-1.06-1.47" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M15.51 12.7a3.565 3.565 0 0 1-2.82 2.82M9.47 14.53 2 22M22 2l-7.47 7.47" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <!--<symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="lock">
        <path d="M19 11H5C3.89543 11 3 11.8954 3 13V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V13C21 11.8954 20.1046 11 19 11Z" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="#323E54" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>-->
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="status">
        <circle cx="8" cy="8" r="4" fill="#323E54"></circle>
        <circle opacity="0.3" cx="8" cy="8" r="8" fill="#323E54"></circle>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="menu-1">
        <path d="M6 8C7.1 8 8 7.1 8 6C8 4.9 7.1 4 6 4C4.9 4 4 4.9 4 6C4 7.1 4.9 8 6 8ZM12 20C13.1 20 14 19.1 14 18C14 16.9 13.1 16 12 16C10.9 16 10 16.9 10 18C10 19.1 10.9 20 12 20ZM6 20C7.1 20 8 19.1 8 18C8 16.9 7.1 16 6 16C4.9 16 4 16.9 4 18C4 19.1 4.9 20 6 20ZM6 14C7.1 14 8 13.1 8 12C8 10.9 7.1 10 6 10C4.9 10 4 10.9 4 12C4 13.1 4.9 14 6 14ZM12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14ZM16 6C16 7.1 16.9 8 18 8C19.1 8 20 7.1 20 6C20 4.9 19.1 4 18 4C16.9 4 16 4.9 16 6ZM12 8C13.1 8 14 7.1 14 6C14 4.9 13.1 4 12 4C10.9 4 10 4.9 10 6C10 7.1 10.9 8 12 8ZM18 14C19.1 14 20 13.1 20 12C20 10.9 19.1 10 18 10C16.9 10 16 10.9 16 12C16 13.1 16.9 14 18 14ZM18 20C19.1 20 20 19.1 20 18C20 16.9 19.1 16 18 16C16.9 16 16 16.9 16 18C16 19.1 16.9 20 18 20Z" fill="#323E54"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="compare">
        <path d="M8.5 5H4.5C3.39543 5 2.5 5.89543 2.5 7V17C2.5 18.1046 3.39543 19 4.5 19H8.5" stroke="#323E54" stroke-linecap="round"></path>
        <path d="M15.5 19L19.5 19C20.6046 19 21.5 18.1046 21.5 17L21.5 7C21.5 5.89543 20.6046 5 19.5 5L15.5 5" stroke="#323E54" stroke-linecap="round"></path>
        <line x1="12" y1="2.5" x2="12" y2="21.5" stroke="#323E54" stroke-linecap="round"></line>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="x-circle">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M15 9L9 15" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M9 9L15 15" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 10" id="sort-asc">
        <rect x="0.400391" y="3.5498" width="91" height="2" fill="#448AFF"></rect>
        <rect x="98.5" y="3.55005" width="91" height="2" fill="#448AFF"></rect>
        <mask id="path-3-inside-1_2771_7901" fill="white">
          <path d="M90 4.94971L94.9497 -4.03523e-05L99.8995 4.94971L94.9497 9.89945L90 4.94971Z"></path>
        </mask>
        <path d="M94.9497 9.89945L93.5355 11.3137L94.9497 12.7279L96.364 11.3137L94.9497 9.89945ZM98.4853 3.53549L93.5355 8.48524L96.364 11.3137L101.314 6.36392L98.4853 3.53549ZM96.364 8.48524L91.4142 3.53549L88.5858 6.36392L93.5355 11.3137L96.364 8.48524Z" fill="#448AFF" mask="url(#path-3-inside-1_2771_7901)"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 11" id="sort-desc">
        <rect y="4.5498" width="91" height="2" fill="#448AFF"></rect>
        <rect x="98.0996" y="4.55005" width="91" height="2" fill="#448AFF"></rect>
        <mask id="path-3-inside-1_2775_7902" fill="white">
          <path d="M99.5 5.12L94.5503 10.0697L89.6005 5.12L94.5503 0.170248L99.5 5.12Z"></path>
        </mask>
        <path d="M94.5503 0.170248L95.9645 -1.24397L94.5503 -2.65818L93.136 -1.24397L94.5503 0.170248ZM91.0147 6.53421L95.9645 1.58446L93.136 -1.24397L88.1863 3.70578L91.0147 6.53421ZM93.136 1.58446L98.0858 6.53421L100.914 3.70578L95.9645 -1.24397L93.136 1.58446Z" fill="#448AFF" mask="url(#path-3-inside-1_2775_7902)"></path>
      </symbol>
      <symbol version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px"
              y="0px" xml:space="preserve" viewBox="0 0 30 30" id="loading-agah">
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 122 1" id="line">
        <rect x="0.0996094" y="0.550049" width="122" height="1" fill="#E0E3EB"></rect>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="export">
        <path d="M16.44 8.8999C20.04 9.2099 21.51 11.0599 21.51 15.1099V15.2399C21.51 19.7099 19.72 21.4999 15.25 21.4999H8.73998C4.26998 21.4999 2.47998 19.7099 2.47998 15.2399V15.1099C2.47998 11.0899 3.92998 9.2399 7.46998 8.9099" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 15.0001V3.62012" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M15.35 5.85L12 2.5L8.65002 5.85" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="document">
        <path d="M22 10V15C22 20 20 22 15 22H9C4 22 2 20 2 15V9C2 4 4 2 9 2H14" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M22 10H18C15 10 14 9 14 6V2L22 10Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="document-upload">
        <path d="M9 17v-6l-2 2M9 11l2 2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M22 10v5c0 5-2 7-7 7H9c-5 0-7-2-7-7V9c0-5 2-7 7-7h5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M22 10h-4c-3 0-4-1-4-4V2l8 8Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="document-linear">
        <path d="M22 10v5c0 5-2 7-7 7H9c-5 0-7-2-7-7V9c0-5 2-7 7-7h5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M22 10h-4c-3 0-4-1-4-4V2l8 8Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 19" id="attach-square">
        <path d="M9.15016 9.35016L8.09263 10.4077C7.50763 10.9927 7.50763 11.9452 8.09263 12.5302C8.67763 13.1152 9.63015 13.1152 10.2151 12.5302L11.8802 10.8652C13.0502 9.69518 13.0502 7.79768 11.8802 6.62018C10.7102 5.45018 8.81264 5.45018 7.63514 6.62018L5.82016 8.43516C4.81516 9.44016 4.81516 11.0677 5.82016 12.0727" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6.75 17H11.25C15 17 16.5 15.5 16.5 11.75V7.25C16.5 3.5 15 2 11.25 2H6.75C3 2 1.5 3.5 1.5 7.25V11.75C1.5 15.5 3 17 6.75 17Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="attach">
        <path d="m12.33 12.15-2.47 2.47a3.495 3.495 0 0 0 0 4.95 3.495 3.495 0 0 0 4.95 0l3.89-3.89a7.007 7.007 0 0 0 0-9.9 7.007 7.007 0 0 0-9.9 0l-4.24 4.24c-2.34 2.34-2.34 6.14 0 8.49" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="note">
        <path d="M20 8.25V18c0 3-1.79 4-4 4H8c-2.21 0-4-1-4-4V8.25c0-3.25 1.79-4 4-4 0 .62.25 1.18.66 1.59.41.41.97.66 1.59.66h3.5C14.99 6.5 16 5.49 16 4.25c2.21 0 4 .75 4 4Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16 4.25c0 1.24-1.01 2.25-2.25 2.25h-3.5c-.62 0-1.18-.25-1.59-.66C8.25 5.43 8 4.87 8 4.25 8 3.01 9.01 2 10.25 2h3.5c.62 0 1.18.25 1.59.66.41.41.66.97.66 1.59ZM8 13h4M8 17h8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="task-square">
        <path d="M12.37 8.88h5.25M6.38 8.88l.75.75 2.25-2.25M12.37 15.88h5.25M6.38 15.88l.75.75 2.25-2.25" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="recovery-convert">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M13.6 11.58v2.73c0 2.28-.91 3.19-3.19 3.19H7.69c-2.27 0-3.19-.91-3.19-3.19v-2.73c0-2.27.91-3.18 3.19-3.18h2.73c2.27 0 3.18.91 3.18 3.18z"></path>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.5 7.68v2.73c0 2.28-.91 3.19-3.19 3.19h-.71v-2.02c0-2.27-.91-3.18-3.19-3.18H8.4v-.72c0-2.28.91-3.18 3.19-3.18h2.73c2.27 0 3.18.91 3.18 3.18zM21 14c0 3.87-3.13 7-7 7l1.05-1.75M1 8c0-3.87 3.13-7 7-7L6.95 2.75"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="key">
        <path d="M19.79 14.93a7.575 7.575 0 0 1-7.6 1.87l-4.71 4.7c-.34.35-1.01.56-1.49.49l-2.18-.3c-.72-.1-1.39-.78-1.5-1.5l-.3-2.18c-.07-.48.16-1.15.49-1.49l4.7-4.7c-.8-2.6-.18-5.55 1.88-7.6 2.95-2.95 7.74-2.95 10.7 0 2.96 2.95 2.96 7.76.01 10.71ZM6.89 17.49l2.3 2.3" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14.5 11a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="key-fill">
        <path d="M19.789 4.22c-2.96-2.95-7.76-2.95-10.7 0-2.07 2.05-2.69 5-1.89 7.6l-4.7 4.7c-.33.34-.56 1.01-.49 1.49l.3 2.18c.11.72.78 1.4 1.5 1.5l2.18.3c.48.07 1.15-.15 1.49-.5l.82-.82c.2-.19.2-.51 0-.71l-1.94-1.94a.754.754 0 0 1 0-1.06c.29-.29.77-.29 1.06 0l1.95 1.95c.19.19.51.19.7 0l2.12-2.11c2.59.81 5.54.18 7.6-1.87 2.95-2.95 2.95-7.76 0-10.71ZM14.499 12a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5Z"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="user-add">
        <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM3.41 22c0-3.87 3.85-7 8.59-7 .96 0 1.89.13 2.76.37" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M22 18c0 .32-.04.63-.12.93-.09.4-.25.79-.46 1.13A3.97 3.97 0 0 1 18 22a3.92 3.92 0 0 1-2.66-1.03c-.3-.26-.56-.57-.76-.91A3.92 3.92 0 0 1 14 18a3.995 3.995 0 0 1 4-4c1.18 0 2.25.51 2.97 1.33.64.71 1.03 1.65 1.03 2.67ZM19.49 17.98h-2.98M18 16.52v2.99" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="user-edit">
        <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="m19.21 15.74-3.54 3.54c-.14.14-.27.4-.3.59l-.19 1.35c-.07.49.27.83.76.76l1.35-.19c.19-.03.46-.16.59-.3l3.54-3.54c.61-.61.9-1.32 0-2.22-.89-.89-1.6-.6-2.21.01Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M18.7 16.25c.3 1.08 1.14 1.92 2.22 2.22" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M3.41 22c0-3.87 3.85-7 8.59-7 1.04 0 2.04.15 2.97.43" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="compare-fill">
        <path d="M15.49 20.76c-.19 0-.38-.07-.53-.22a.754.754 0 010-1.06l5.01-5.01c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06l-5.01 5.01c-.15.14-.34.22-.53.22z"></path>
        <path d="M20.5 15.74h-17c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h17c.41 0 .75.34.75.75s-.34.75-.75.75zM3.5 9.76c-.19 0-.38-.07-.53-.22a.754.754 0 010-1.06l5.01-5.01c.29-.29.77-.29 1.06 0 .29.29.29.77 0 1.06L4.03 9.54c-.14.14-.34.22-.53.22z"></path>
        <path d="M20.5 9.76h-17c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h17c.41 0 .75.34.75.75s-.34.75-.75.75z"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 20" id="agah-group-logo">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M10.919 0.000107081C9.44453 0.00203016 7.98869 0.330011 6.65579 0.960558C5.3229 1.59111 4.14595 2.50861 3.20923 3.64736C2.27251 4.78611 1.59922 6.11792 1.23757 7.5474C0.875922 8.97687 0.834871 10.4686 1.11736 11.9158C1.39984 13.363 1.99888 14.7299 2.87155 15.9184C3.74422 17.1069 4.86894 18.0878 6.16513 18.7907C7.46133 19.4936 8.89693 19.9011 10.3691 19.9841C11.8413 20.0672 13.3136 19.8236 14.6806 19.2708C14.1829 18.1482 13.6563 16.9155 13.1123 15.5787C11.9199 16.0371 10.6122 16.1018 9.38036 15.7634C8.14856 15.4251 7.05736 14.7014 6.26644 13.6982C5.47552 12.6951 5.02638 11.4652 4.98475 10.1884C4.94312 8.91166 5.31117 7.65509 6.03506 6.60255C6.75895 5.55002 7.80068 4.75677 9.00782 4.33888C10.215 3.92098 11.5242 3.90037 12.7439 4.28006C13.9636 4.65975 15.0298 5.41981 15.7864 6.44903C16.5431 7.47826 16.9505 8.72262 16.9491 10.0001H21C20.9955 8.6813 20.731 7.37638 20.2218 6.1599C19.7126 4.94343 18.9686 3.83925 18.0323 2.91052C17.096 1.98178 15.9859 1.24671 14.7653 0.747314C13.5448 0.247924 12.2378 -0.00598501 10.919 0.000107081Z" fill="#323E54"></path>
        <path fill-rule="evenodd" clip-rule="evenodd" d="M10.9138 10.0062L13.1129 15.5733C14.2488 15.1556 15.2273 14.3958 15.9134 13.3988C16.5996 12.4017 16.9596 11.2164 16.9439 10.0062H10.9138Z" fill="#007EE5"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" id="refresh">
        <path stroke-linecap="round" stroke-linejoin="round" d="M22 12c0 5.52-4.48 10-10 10s-8.89-5.56-8.89-5.56m0 0h4.52m-4.52 0v5M2 12C2 6.48 6.44 2 12 2c6.67 0 10 5.56 10 5.56m0 0v-5m0 5h-4.44"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" id="lock">
        <path d="M5 8.33332V6.66666C5 3.90832 5.83333 1.66666 10 1.66666C14.1667 1.66666 15 3.90832 15 6.66666V8.33332" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10.0001 15.4167C11.1507 15.4167 12.0834 14.4839 12.0834 13.3333C12.0834 12.1827 11.1507 11.25 10.0001 11.25C8.84949 11.25 7.91675 12.1827 7.91675 13.3333C7.91675 14.4839 8.84949 15.4167 10.0001 15.4167Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14.1667 18.3333H5.83341C2.50008 18.3333 1.66675 17.5 1.66675 14.1667V12.5C1.66675 9.16668 2.50008 8.33334 5.83341 8.33334H14.1667C17.5001 8.33334 18.3334 9.16668 18.3334 12.5V14.1667C18.3334 17.5 17.5001 18.3333 14.1667 18.3333Z" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" id="dashboard">
        <path d="M18.3333 7.10002V3.31669C18.3333 2.14169 17.8 1.66669 16.475 1.66669H13.1083C11.7833 1.66669 11.25 2.14169 11.25 3.31669V7.09169C11.25 8.27502 11.7833 8.74169 13.1083 8.74169H16.475C17.8 8.75002 18.3333 8.27502 18.3333 7.10002Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M18.3333 16.475V13.1083C18.3333 11.7833 17.8 11.25 16.475 11.25H13.1083C11.7833 11.25 11.25 11.7833 11.25 13.1083V16.475C11.25 17.8 11.7833 18.3333 13.1083 18.3333H16.475C17.8 18.3333 18.3333 17.8 18.3333 16.475Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8.75008 7.10002V3.31669C8.75008 2.14169 8.21675 1.66669 6.89175 1.66669H3.52508C2.20008 1.66669 1.66675 2.14169 1.66675 3.31669V7.09169C1.66675 8.27502 2.20008 8.74169 3.52508 8.74169H6.89175C8.21675 8.75002 8.75008 8.27502 8.75008 7.10002Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8.75008 16.475V13.1083C8.75008 11.7833 8.21675 11.25 6.89175 11.25H3.52508C2.20008 11.25 1.66675 11.7833 1.66675 13.1083V16.475C1.66675 17.8 2.20008 18.3333 3.52508 18.3333H6.89175C8.21675 18.3333 8.75008 17.8 8.75008 16.475Z" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" id="money-receive">
        <path d="M7.91699 11.4583C7.91699 12.2667 8.542 12.9167 9.30867 12.9167H10.8753C11.542 12.9167 12.0837 12.35 12.0837 11.6417C12.0837 10.8833 11.7503 10.6083 11.2587 10.4333L8.75033 9.55834C8.25866 9.38334 7.92533 9.11668 7.92533 8.35001C7.92533 7.65001 8.46699 7.07501 9.13365 7.07501H10.7003C11.467 7.07501 12.092 7.72501 12.092 8.53335" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10 6.25V13.75" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M18.3337 10C18.3337 14.6 14.6003 18.3334 10.0003 18.3334C5.40033 18.3334 1.66699 14.6 1.66699 10C1.66699 5.40002 5.40033 1.66669 10.0003 1.66669" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14.167 2.5V5.83333H17.5003" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M18.3337 1.66669L14.167 5.83335" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" id="layer">
        <path d="M9.75812 2.18999L14.1831 4.15499C15.4581 4.71749 15.4581 5.64749 14.1831 6.20999L9.75812 8.17499C9.25562 8.39999 8.43062 8.39999 7.92812 8.17499L3.50313 6.20999C2.22813 5.64749 2.22813 4.71749 3.50313 4.15499L7.92812 2.18999C8.43062 1.96499 9.25562 1.96499 9.75812 2.18999Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.25 8.25C2.25 8.88 2.7225 9.6075 3.3 9.8625L8.3925 12.1275C8.7825 12.3 9.225 12.3 9.6075 12.1275L14.7 9.8625C15.2775 9.6075 15.75 8.88 15.75 8.25" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.25 12C2.25 12.6975 2.6625 13.3275 3.3 13.6125L8.3925 15.8775C8.7825 16.05 9.225 16.05 9.6075 15.8775L14.7 13.6125C15.3375 13.3275 15.75 12.6975 15.75 12" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" id="archive">
        <path d="M14.625 7.66498V14.25C14.625 15.75 14.25 16.5 12.375 16.5H5.625C3.75 16.5 3.375 15.75 3.375 14.25V7.66498" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M3.75 1.5H14.25C15.75 1.5 16.5 2.25 16.5 3.75V5.25C16.5 6.75 15.75 7.5 14.25 7.5H3.75C2.25 7.5 1.5 6.75 1.5 5.25V3.75C1.5 2.25 2.25 1.5 3.75 1.5Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.63477 10.5H10.3648" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" id="warning">
        <path d="M9 6.75V10.5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M9.00007 16.0584H4.45507C1.85257 16.0584 0.765072 14.1984 2.02507 11.9259L4.36507 7.71094L6.57007 3.75094C7.90507 1.34344 10.0951 1.34344 11.4301 3.75094L13.6351 7.71844L15.9751 11.9334C17.2351 14.2059 16.1401 16.0659 13.5451 16.0659H9.00007V16.0584Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8.99609 12.75H9.00283" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="warning-toast">
        <path d="M10.29 3.86L1.82002 18C1.64539 18.3024 1.55299 18.6453 1.55201 18.9945C1.55103 19.3437 1.64151 19.6871 1.81445 19.9905C1.98738 20.2939 2.23675 20.5467 2.53773 20.7239C2.83871 20.901 3.18082 20.9962 3.53002 21H20.47C20.8192 20.9962 21.1613 20.901 21.4623 20.7239C21.7633 20.5467 22.0127 20.2939 22.1856 19.9905C22.3585 19.6871 22.449 19.3437 22.448 18.9945C22.4471 18.6453 22.3547 18.3024 22.18 18L13.71 3.86C13.5318 3.56611 13.2807 3.32312 12.9812 3.15448C12.6817 2.98585 12.3438 2.89726 12 2.89726C11.6563 2.89726 11.3184 2.98585 11.0188 3.15448C10.7193 3.32312 10.4683 3.56611 10.29 3.86V3.86Z" stroke="#FF9800" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 9V13" stroke="#FF9800" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 17H12.01" stroke="#FF9800" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="info-toast">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#007EE5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 16V12" stroke="#007EE5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 8H12.01" stroke="#007EE5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="success-toast">
        <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18456 2.99721 7.13633 4.39828 5.49707C5.79935 3.85782 7.69279 2.71538 9.79619 2.24015C11.8996 1.76491 14.1003 1.98234 16.07 2.86" stroke="#089981" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M22 4L12 14.01L9 11.01" stroke="#089981" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="error-toast">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#F23645" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M15 9L9 15" stroke="#F23645" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M9 9L15 15" stroke="#F23645" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="animate-icon-toast">
        <path d="M12 2V6" stroke="#143366" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 18V22" stroke="#143366" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.92999 4.93L7.75999 7.76" stroke="#143366" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16.24 16.24L19.07 19.07" stroke="#143366" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2 12H6" stroke="#143366" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M18 12H22" stroke="#143366" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.92999 19.07L7.75999 16.24" stroke="#143366" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16.24 7.76L19.07 4.93" stroke="#143366" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" id="arrow-left-grid">
        <path d="M15.8327 10H4.16602" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M9.99935 15.8337L4.16602 10.0003L9.99935 4.16699" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" id="arrow-right-grid">
        <path d="M10.8223 4.44727L15.3748 8.99977L10.8223 13.5523" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M2.625 9H15.2475" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol version="1.1" id="left-double-arrow" xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" viewBox="0 0 511.801 511.801">
    <g>
      <g>
        <g>
          <path d="M271.067,255.84l237.76-237.76c4.053-4.267,3.947-10.987-0.213-15.04c-4.16-3.947-10.667-3.947-14.827,0L248.453,248.373
\t\t\t\tc-4.16,4.16-4.16,10.88,0,15.04l245.333,245.333c4.267,4.053,10.987,3.947,15.04-0.213c3.947-4.16,3.947-10.667,0-14.827
\t\t\t\tL271.067,255.84z"></path>
          <path d="M25.733,255.84l237.76-237.76c4.053-4.267,3.947-10.987-0.213-15.04c-4.16-3.947-10.667-3.947-14.827,0L3.12,248.267
\t\t\t\tc-4.16,4.16-4.16,10.88,0,15.04L248.453,508.64c4.267,4.053,10.987,3.947,15.04-0.213c3.947-4.16,3.947-10.667,0-14.827
\t\t\t\tL25.733,255.84z"></path>
        </g>
      </g>
    </g>
  </symbol>
      <symbol version="1.1" id="down-double-arrow" xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" viewBox="0 0 511.881 511.881">
    <g>
      <g>
        <g>
          <path d="M248.36,263.428c4.16,4.16,10.88,4.16,15.04,0L508.733,18.095c4.053-4.267,3.947-10.987-0.213-15.04
\t\t\t\tc-4.16-3.947-10.667-3.947-14.827,0l-237.76,237.76L18.173,3.054C13.907-1.106,7.187-0.999,3.027,3.268
\t\t\t\tc-3.947,4.16-3.947,10.667,0,14.827L248.36,263.428z"></path>
          <path d="M508.627,248.388c-4.267-4.053-10.773-4.053-14.933,0l-237.76,237.76l-237.76-237.76
\t\t\t\tc-4.267-4.053-10.987-3.947-15.04,0.213c-3.947,4.16-3.947,10.667,0,14.827l245.333,245.333c4.16,4.16,10.88,4.16,15.04,0
\t\t\t\tL508.84,263.428C512.893,259.161,512.787,252.441,508.627,248.388z"></path>
        </g>
      </g>
    </g>
  </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 86 84" id="bars">
        <path d="M0 23C0 19.6863 2.68629 17 6 17H12C15.3137 17 18 19.6863 18 23V84H0V23Z"></path>
        <path d="M34 49C34 45.6863 36.6863 43 40 43H46C49.3137 43 52 45.6863 52 49V84H34V49Z"></path>
        <path d="M68 6C68 2.68629 70.6863 0 74 0H80C83.3137 0 86 2.68629 86 6V84H68V6Z"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" id="setting">
        <path d="M9 11.25C10.2426 11.25 11.25 10.2426 11.25 9C11.25 7.75736 10.2426 6.75 9 6.75C7.75736 6.75 6.75 7.75736 6.75 9C6.75 10.2426 7.75736 11.25 9 11.25Z" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M1.5 9.66007V8.34007C1.5 7.56007 2.1375 6.91507 2.925 6.91507C4.2825 6.91507 4.8375 5.95507 4.155 4.77757C3.765 4.10257 3.9975 3.22507 4.68 2.83507L5.9775 2.09257C6.57 1.74007 7.335 1.95007 7.6875 2.54257L7.77 2.68507C8.445 3.86257 9.555 3.86257 10.2375 2.68507L10.32 2.54257C10.6725 1.95007 11.4375 1.74007 12.03 2.09257L13.3275 2.83507C14.01 3.22507 14.2425 4.10257 13.8525 4.77757C13.17 5.95507 13.725 6.91507 15.0825 6.91507C15.8625 6.91507 16.5075 7.55257 16.5075 8.34007V9.66007C16.5075 10.4401 15.87 11.0851 15.0825 11.0851C13.725 11.0851 13.17 12.0451 13.8525 13.2226C14.2425 13.9051 14.01 14.7751 13.3275 15.1651L12.03 15.9076C11.4375 16.2601 10.6725 16.0501 10.32 15.4576L10.2375 15.3151C9.5625 14.1376 8.4525 14.1376 7.77 15.3151L7.6875 15.4576C7.335 16.0501 6.57 16.2601 5.9775 15.9076L4.68 15.1651C3.9975 14.7751 3.765 13.8976 4.155 13.2226C4.8375 12.0451 4.2825 11.0851 2.925 11.0851C2.1375 11.0851 1.5 10.4401 1.5 9.66007Z" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" id="camera">
        <path d="M5.07 16.5H12.93C15 16.5 15.825 15.2325 15.9225 13.6875L16.3125 7.4925C16.4175 5.8725 15.1275 4.5 13.5 4.5C13.0425 4.5 12.6225 4.2375 12.4125 3.8325L11.8725 2.745C11.5275 2.0625 10.6275 1.5 9.8625 1.5H8.145C7.3725 1.5 6.4725 2.0625 6.1275 2.745L5.5875 3.8325C5.3775 4.2375 4.9575 4.5 4.5 4.5C2.8725 4.5 1.5825 5.8725 1.6875 7.4925L2.0775 13.6875C2.1675 15.2325 3 16.5 5.07 16.5Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.875 6H10.125" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M9 13.5C10.3425 13.5 11.4375 12.405 11.4375 11.0625C11.4375 9.72 10.3425 8.625 9 8.625C7.6575 8.625 6.5625 9.72 6.5625 11.0625C6.5625 12.405 7.6575 13.5 9 13.5Z" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" id="maximize">
        <path d="M1.5 6.75V4.875C1.5 3.0075 3.0075 1.5 4.875 1.5H6.75" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M11.25 1.5H13.125C14.9925 1.5 16.5 3.0075 16.5 4.875V6.75" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16.5 12V13.125C16.5 14.9925 14.9925 16.5 13.125 16.5H12" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6.75 16.5H4.875C3.0075 16.5 1.5 14.9925 1.5 13.125V11.25" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" id="minimize">
        <path d="M11.25 16.5V14.625C11.25 12.7575 12.7575 11.25 14.625 11.25H16.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M1.5 11.25H3.375C5.2425 11.25 6.75 12.7575 6.75 14.625V16.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6.75 1.5V2.8125C6.75 4.99125 4.99125 6.75 2.8125 6.75H1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16.5 6.75H14.625C12.7575 6.75 11.25 5.2425 11.25 3.375V1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="add-remove">
        <path d="M2.23324 1.33337H8.16658C8.65992 1.33337 9.06657 1.74004 9.06657 2.23338V3.22003C9.06657 3.58003 8.83991 4.02671 8.61991 4.25338L6.6866 5.96004C6.41994 6.18671 6.23991 6.63337 6.23991 6.99337V8.92672C6.23991 9.19338 6.05992 9.55338 5.83325 9.69338L5.20658 10.1C4.61992 10.46 3.81323 10.0534 3.81323 9.33337V6.95337C3.81323 6.64004 3.63325 6.23338 3.45325 6.00671L1.74658 4.20671C1.51991 3.98004 1.33992 3.58004 1.33992 3.3067V2.27338C1.33326 1.74004 1.7399 1.33337 2.23324 1.33337Z" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M1.33301 7.99996V9.99996C1.33301 13.3333 2.66634 14.6666 5.99968 14.6666H9.99968C13.333 14.6666 14.6663 13.3333 14.6663 9.99996V5.99996C14.6663 3.91996 14.1463 2.61329 12.9397 1.93329C12.5997 1.73996 11.9197 1.59329 11.2997 1.49329" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8.66699 8.66663H12.0003" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.33301 11.3334H11.9997" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 19" id="folder-add">
        <path d="M9.04492 12.875V9.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10.875 11H7.125" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16.5 8.75V13.25C16.5 16.25 15.75 17 12.75 17H5.25C2.25 17 1.5 16.25 1.5 13.25V5.75C1.5 2.75 2.25 2 5.25 2H6.375C7.5 2 7.7475 2.33 8.175 2.9L9.3 4.4C9.585 4.775 9.75 5 10.5 5H12.75C15.75 5 16.5 5.75 16.5 8.75Z" stroke-miterlimit="10"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" id="preview">
        <path d="M6.75 16.5H11.25C15 16.5 16.5 15 16.5 11.25V6.75C16.5 3 15 1.5 11.25 1.5H6.75C3 1.5 1.5 3 1.5 6.75V11.25C1.5 15 3 16.5 6.75 16.5Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M13.5 5.8125V10.875C13.5 10.05 12.825 9.375 12 9.375H6C5.175 9.375 4.5 10.05 4.5 10.875V5.8125C4.5 4.9875 5.175 4.3125 6 4.3125H12C12.825 4.3125 13.5 4.9875 13.5 5.8125Z" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14.25 11.8125H13.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.5 11.8125H3.75" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M13.5 10.5V8.25C13.5 7.425 12.825 6.75 12 6.75H6C5.175 6.75 4.5 7.425 4.5 8.25V10.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M13.5 10.875V11.8125H10.875C10.875 12.8475 10.035 13.6875 9 13.6875C7.965 13.6875 7.125 12.8475 7.125 11.8125H4.5V10.875C4.5 10.05 5.175 9.375 6 9.375H12C12.825 9.375 13.5 10.05 13.5 10.875Z" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 17" id="arrow-left-preview">
        <path d="M9.99998 13.7797L5.65331 9.43306C5.13998 8.91973 5.13998 8.07973 5.65331 7.56639L9.99998 3.21973" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 23 22" id="arrow-right-preview">
        <path d="M8.66797 18.2602L14.6446 12.2836C15.3505 11.5777 15.3505 10.4227 14.6446 9.7169L8.66797 3.74023" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 19" id="repeat">
        <path d="M2.68506 4.78906H13.0651C14.3101 4.78906 15.3151 5.79406 15.3151 7.03906V9.52907" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M5.05506 2.41895L2.68506 4.78893L5.05506 7.15895" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M15.3151 15.0486H4.93506C3.69006 15.0486 2.68506 14.0436 2.68506 12.7986V10.3086" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12.9453 17.4187L15.3153 15.0487L12.9453 12.6787" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" id="star2">
        <path d="M10.2974 2.63248L11.6174 5.27248C11.7974 5.63998 12.2774 5.99248 12.6824 6.05998L15.0749 6.45748C16.6049 6.71248 16.9649 7.82248 15.8624 8.91748L14.0024 10.7775C13.6874 11.0925 13.5149 11.7 13.6124 12.135L14.1449 14.4375C14.5649 16.26 13.5974 16.965 11.9849 16.0125L9.74243 14.685C9.33743 14.445 8.66993 14.445 8.25743 14.685L6.01493 16.0125C4.40993 16.965 3.43493 16.2525 3.85493 14.4375L4.38743 12.135C4.48493 11.7 4.31243 11.0925 3.99743 10.7775L2.13743 8.91748C1.04243 7.82248 1.39493 6.71248 2.92493 6.45748L5.31743 6.05998C5.71493 5.99248 6.19493 5.63998 6.37493 5.27248L7.69493 2.63248C8.41493 1.19998 9.58493 1.19998 10.2974 2.63248Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="timer">
        <path d="M13.8337 8.83333C13.8337 12.0533 11.2203 14.6667 8.00033 14.6667C4.78033 14.6667 2.16699 12.0533 2.16699 8.83333C2.16699 5.61333 4.78033 3 8.00033 3C11.2203 3 13.8337 5.61333 13.8337 8.83333Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8 5.33398V8.66732" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6 1.33398H10" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" id="add-remove">
        <path d="M2.23324 1.33337H8.16658C8.65992 1.33337 9.06657 1.74004 9.06657 2.23338V3.22003C9.06657 3.58003 8.83991 4.02671 8.61991 4.25338L6.6866 5.96004C6.41994 6.18671 6.23991 6.63337 6.23991 6.99337V8.92672C6.23991 9.19338 6.05992 9.55338 5.83325 9.69338L5.20658 10.1C4.61992 10.46 3.81323 10.0534 3.81323 9.33337V6.95337C3.81323 6.64004 3.63325 6.23338 3.45325 6.00671L1.74658 4.20671C1.51991 3.98004 1.33992 3.58004 1.33992 3.3067V2.27338C1.33326 1.74004 1.7399 1.33337 2.23324 1.33337Z" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M1.33301 7.99996V9.99996C1.33301 13.3333 2.66634 14.6666 5.99968 14.6666H9.99968C13.333 14.6666 14.6663 13.3333 14.6663 9.99996V5.99996C14.6663 3.91996 14.1463 2.61329 12.9397 1.93329C12.5997 1.73996 11.9197 1.59329 11.2997 1.49329" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M8.66699 8.66663H12.0003" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7.33301 11.3334H11.9997" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 16" id="link-square">
        <path d="M6.20763 10.6799C5.70096 10.6333 5.20096 10.3999 4.8143 9.99326C3.9343 9.06659 3.9343 7.54659 4.8143 6.61993L6.2743 5.0866C7.1543 4.15993 8.60097 4.15993 9.48764 5.0866C10.3676 6.01327 10.3676 7.53327 9.48764 8.45993L8.76096 9.2266" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M11.3008 5.31982C11.8075 5.36649 12.3075 5.59982 12.6942 6.00649C13.5742 6.93316 13.5742 8.45316 12.6942 9.37982L11.2342 10.9131C10.3542 11.8398 8.90751 11.8398 8.02084 10.9131C7.14084 9.98648 7.14084 8.46648 8.02084 7.53982L8.74751 6.77315" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M6.75431 14.6668H10.7543C14.0876 14.6668 15.421 13.3335 15.421 10.0002V6.00016C15.421 2.66683 14.0876 1.3335 10.7543 1.3335H6.75431C3.42098 1.3335 2.08765 2.66683 2.08765 6.00016V10.0002C2.08765 13.3335 3.42098 14.6668 6.75431 14.6668Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 18" id="candle-chart">
        <path d="M4.28575 2.9999H3.64289V0.428467H2.35718V2.9999H1.71432C1.48699 2.9999 1.26897 3.0902 1.10823 3.25095C0.947484 3.41169 0.857178 3.62971 0.857178 3.85704V14.1428C0.857178 14.3701 0.947484 14.5881 1.10823 14.7488C1.26897 14.9096 1.48699 14.9999 1.71432 14.9999H2.35718V17.5713H3.64289V14.9999H4.28575C4.51308 14.9999 4.7311 14.9096 4.89184 14.7488C5.05259 14.5881 5.14289 14.3701 5.14289 14.1428V3.85704C5.14289 3.62971 5.05259 3.41169 4.89184 3.25095C4.7311 3.0902 4.51308 2.9999 4.28575 2.9999ZM2.14289 13.7142V4.28561H3.85718V13.7142H2.14289ZM9.00004 11.1428V6.85704H10.7143V11.1428H9.00004ZM9.20575 5.57132H8.57146C8.34414 5.57132 8.12612 5.66163 7.96537 5.82238C7.80463 5.98312 7.71432 6.20114 7.71432 6.42847V11.5713C7.71432 11.7987 7.80463 12.0167 7.96537 12.1774C8.12612 12.3382 8.34414 12.4285 8.57146 12.4285H9.21432V14.9999H10.5V12.4285H11.1429C11.3702 12.4285 11.5882 12.3382 11.749 12.1774C11.9097 12.0167 12 11.7987 12 11.5713V6.42847C12 6.20114 11.9097 5.98312 11.749 5.82238C11.5882 5.66163 11.3702 5.57132 11.1429 5.57132H10.4915V2.9999H9.20575V5.57132Z" fill="#787B86"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 12" id="line-chart">
        <path d="M15.7543 0.299963C16.44 -0.351466 17.5714 0.128535 17.5714 1.07139V10.9285C17.5714 11.5285 17.0914 12 16.5 12H1.50002C0.908589 12 0.428589 11.52 0.428589 10.9371V6.23996C0.428589 5.91425 0.582875 5.60568 0.840017 5.39996L5.33145 1.90282C5.72573 1.59425 6.28287 1.60282 6.66859 1.91996L10.68 5.17711L15.7543 0.299963ZM16.2857 1.56853L11.16 6.48853C11.0464 6.59877 10.8962 6.66323 10.738 6.66955C10.5798 6.67588 10.4249 6.62363 10.3029 6.52282L5.99145 3.00853L1.7143 6.35139V10.7228H16.2857V1.56853Z" fill="#323E54"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 119" id="empty-layer">
        <g clip-path="url(#clip0_8596_32920)">
          <path d="M91.25 102.81L90.27 94.8698L88.83 95.0498L87.37 95.2298L88.35 103.17C88.57 104.93 87.31 106.53 85.55 106.75L17.15 115.15C15.39 115.37 13.79 114.11 13.57 112.35L3.04998 26.5898C2.98998 26.1098 3.32998 25.6698 3.80998 25.6098L9.48997 24.9698C10.29 24.8898 10.87 24.1498 10.77 23.3498C10.69 22.5498 9.94998 21.9698 9.14998 22.0698L3.46998 22.7098C3.46998 22.7098 3.44998 22.7098 3.42998 22.7098C1.38998 22.9698 -0.0900245 24.8698 0.149975 26.9498L10.67 112.71C11.09 116.07 14.15 118.47 17.51 118.05L85.91 109.65C89.27 109.23 91.67 106.17 91.25 102.81Z" fill="#E0E3EB"></path>
          <path d="M97.95 16.5699L84.19 2.82991C83.81 2.44991 83.37 2.14991 82.93 1.86991V15.8099C82.93 16.9299 83.85 17.8499 84.97 17.8499H94.23C95.03 17.8499 95.69 18.5099 95.69 19.3099C95.69 20.1099 95.03 20.7699 94.23 20.7699H84.97C82.23 20.7699 80.01 18.5499 80.01 15.8099V0.949912C79.87 0.949912 79.71 0.909912 79.57 0.909912H31.09C27.47 0.909912 24.55 3.82991 24.55 7.44991V89.5499C24.55 93.1699 27.47 96.0899 31.09 96.0899H93.35C96.97 96.0899 99.89 93.1699 99.89 89.5499V21.1899C99.89 19.4499 99.21 17.7899 97.97 16.5699H97.95ZM41.31 37.9899H67.91C68.71 37.9899 69.37 38.6499 69.37 39.4499C69.37 40.2499 68.71 40.9099 67.91 40.9099H41.31C40.51 40.9099 39.85 40.2499 39.85 39.4499C39.85 38.6499 40.51 37.9899 41.31 37.9899ZM67.91 66.9099H41.31C40.51 66.9099 39.85 66.2499 39.85 65.4499C39.85 64.6499 40.51 63.9899 41.31 63.9899H67.91C68.71 63.9899 69.37 64.6499 69.37 65.4499C69.37 66.2499 68.71 66.9099 67.91 66.9099ZM85.31 54.3299H41.33C40.53 54.3299 39.87 53.6699 39.87 52.8699C39.87 52.0699 40.53 51.4099 41.33 51.4099H85.31C86.11 51.4099 86.77 52.0699 86.77 52.8699C86.77 53.6699 86.11 54.3299 85.31 54.3299Z" fill="#E0E3EB"></path>
        </g>
        <defs>
          <clipPath id="clip0_8596_32920">
            <rect width="99.74" height="117.18" fill="white" transform="translate(0.130005 0.909912)"></rect>
          </clipPath>
        </defs>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 131" id="404-layer">
        <g clip-path="url(#clip0_8473_2681)">
          <path d="M32.2176 114.554L56.9841 100.212L56.6837 96.7714C50.21 95.6376 43.7307 94.4075 37.206 93.4382C34.9839 93.1037 34.213 92.3044 34.1676 90.037C34.0543 84.5667 33.6801 79.1021 33.3967 73.6318C33.3457 72.7135 33.2437 71.8008 33.1189 70.4176H0.467285V69.4937H33.1643C32.6938 60.5938 32.2233 52.1418 31.8095 43.6841C31.3957 35.3341 31.0442 26.9842 30.6361 18.0843L58.8321 26.0205C55.1191 17.3304 51.4666 8.96345 47.85 0.500098C48.5 0.499866 49.3946 0.498111 50.0967 0.494385C74.336 2.89791 98.5696 5.33734 122.798 7.81266C123.625 7.90336 124.595 8.88971 125.065 9.706C125.471 10.5717 125.748 11.4922 125.887 12.4383L194.387 14.8078C194.574 17.0413 194.79 19.0707 194.898 21.1001C195.697 36.4679 196.519 51.8357 197.21 67.2035C197.301 69.2386 198.174 69.471 199.829 69.471C212.017 69.4256 224.205 69.4426 236.392 69.471C237.441 69.471 238.495 69.573 239.544 69.624V70.4743H197.511C197.636 73.1896 197.675 75.4344 197.874 77.6679C198.021 79.3685 197.477 80.2925 195.805 81.0974C184.575 86.477 173.436 92.055 162.223 97.4743C160.477 98.3189 159.786 99.3053 159.825 101.312C159.961 108.273 159.876 115.24 159.876 122.57C159.071 122.258 158.062 121.929 157.104 121.487C150.336 118.375 143.545 115.291 136.828 112.071C135.212 111.295 134.169 111.465 132.825 112.638C126.295 118.222 119.629 123.652 113.11 129.253C112.514 129.827 111.777 130.233 110.974 130.432C110.171 130.631 109.33 130.615 108.535 130.387C84.0407 125.364 59.5293 120.449 35.0179 115.489C34.2923 115.331 33.6348 115.013 32.2176 114.554ZM31.8775 19.6489C31.8775 20.5275 31.8775 20.896 31.8775 21.2588C32.588 35.1924 33.2966 49.1261 34.0033 63.0597C34.4568 71.9085 34.8876 80.763 35.4488 89.6061C35.5055 90.4848 36.2934 91.9246 36.9453 92.055C43.5833 93.3475 50.261 94.4245 56.8877 95.5583C59.0418 91.987 55.4819 89.6912 55.6123 86.8625C56.3838 85.7907 56.8837 84.5477 57.0691 83.2402C57.2789 80.4059 57.2732 77.5999 57.2505 74.7769C57.2505 73.201 57.7267 72.294 59.4273 72.1579C60.8275 72.0502 61.4964 71.3927 61.4114 69.7657C60.7141 56.2062 60.1246 42.6411 59.416 29.0872C59.3518 28.6722 59.1898 28.2784 58.9434 27.9384C58.697 27.5983 58.3732 27.3218 57.9988 27.1315C49.4277 24.5976 40.817 22.1885 31.8775 19.6489ZM130.377 33.7696C128.183 25.6634 126.125 17.8576 123.886 10.1028C123.71 9.49626 122.304 8.96908 121.426 8.87838C105.096 7.17021 88.759 5.51117 72.4143 3.90126C65.011 3.16433 57.6077 2.47843 49.7395 1.73016C52.7496 8.73666 55.8674 15.2727 58.3389 22.0467C59.6597 25.6577 61.7401 26.7404 65.2944 27.0692C79.1033 28.3333 92.8896 29.9035 106.676 31.3264C114.459 32.137 122.242 32.9306 130.377 33.7696ZM131.839 35.3285C132.922 60.1573 133.988 84.5723 135.07 109.413C142.916 105.581 150.376 101.987 157.745 98.2509C158.312 97.9731 158.561 96.6467 158.55 95.8134C158.51 91.4768 158.312 87.1459 158.216 82.8094C157.949 70.548 157.739 58.2866 157.394 46.0253C157.365 44.9992 156.708 43.3383 155.965 43.0889C148.125 40.4246 140.217 37.9871 131.839 35.3285ZM35.4998 114.072C36.0535 114.317 36.6214 114.529 37.2004 114.707C61.058 119.522 84.9232 124.302 108.796 129.049C110.029 129.205 111.273 128.873 112.265 128.125C118.206 123.306 124.028 118.346 129.889 113.426C130.785 112.672 131.663 111.895 133.035 110.716L85.2425 101.936C85.3219 102.236 85.4012 102.531 85.4863 102.826C84.2165 103.472 83.0091 104.379 81.6599 104.708C78.6532 105.476 75.5958 106.031 72.5106 106.368C70.8 106.506 69.0823 106.209 67.5165 105.507C64.5291 104.141 61.7345 101.125 58.8491 101.119C55.9637 101.114 53.0614 103.908 50.2044 105.546C45.3916 108.296 40.613 111.102 35.4998 114.072ZM92.6402 86.0122L112.345 78.8243C102.045 75.083 95.1854 68.5016 90.8432 59.3127C86.501 50.1237 86.467 40.572 88.7798 30.6745L60.5781 27.6701C61.281 42.3671 61.9688 56.7712 62.6415 70.8825C65.045 71.1376 67.5222 70.6557 68.6673 71.6704C72.0685 74.6918 75.2146 72.8042 78.6612 72.328C81.881 71.8632 85.8151 71.3133 88.3716 72.7248C90.9282 74.1363 92.4928 77.7869 93.8192 80.7573C94.3634 81.9874 93.1447 83.9998 92.6402 86.0122ZM134.345 34.2684V34.8353L154.242 41.1899C158.584 42.5787 158.584 42.5787 158.595 47.1987V58.5361C159.288 58.482 159.976 58.3778 160.653 58.2243C171.452 54.2902 182.234 50.3222 193.038 46.4108C194.54 45.8722 194.977 45.0446 194.886 43.463C194.421 35.748 194.093 28.0272 193.679 20.3064C193.611 19.0423 193.373 17.7839 193.186 16.3384L134.345 34.2684ZM85.1461 99.9288L85.6677 100.79L133.903 109.662C133.483 100.439 133.086 91.5619 132.706 83.1042C126.692 81.9421 121.239 80.865 115.774 79.8503C114.957 79.6433 114.102 79.6433 113.286 79.8503C106.256 82.3295 99.2498 84.8671 92.266 87.4634C90.5257 88.1153 89.7264 89.5891 90.8205 91.2954C91.9542 93.0924 91.3874 94.0561 89.8965 95.2635C88.1676 96.624 86.7164 98.3529 85.1461 99.9288ZM159.65 96.7001C159.65 96.7001 159.947 97.1926 160.891 96.7317C172.331 91.148 183.781 85.587 195.17 79.8957C195.907 79.5272 196.57 78.1611 196.547 77.2768C196.428 72.4697 196.094 67.6683 195.816 62.867C195.714 61.1267 195.578 59.3921 195.464 57.7992C195.011 57.6801 194.898 57.6064 194.835 57.6348C183.396 62.5476 171.966 67.4605 160.545 72.3733C160.226 72.5304 159.948 72.7589 159.732 73.0411C159.515 73.3232 159.367 73.6515 159.298 74.0003C159.242 81.619 159.65 89.5501 159.65 96.7001ZM84.9818 79.7823C89.0235 81.1768 89.1256 81.4432 88.4737 85.1166C88.3621 86.2812 88.3526 87.4535 88.4453 88.6198L89.511 88.7275C90.6448 86.2616 92.8726 83.6257 92.5495 81.3582C92.164 78.6486 89.9872 75.7689 87.7991 73.8812C86.3706 72.6511 83.2641 72.2656 81.4048 72.9345C79.0013 73.8075 77.1136 76.0977 74.7044 78.0364C73.0038 76.6022 70.9914 74.8959 68.928 73.2917C68.2251 72.7248 67.2785 72.0672 66.5075 72.1579C64.2656 72.4002 62.0448 72.8094 59.8638 73.3824C59.5444 73.4888 59.2557 73.6714 59.0226 73.9143C58.7896 74.1573 58.6191 74.4533 58.526 74.7769C58.4069 78.1781 58.4636 81.619 58.4636 85.9839C61.383 84.2096 63.7639 82.9624 65.9236 81.4036C69.3532 78.9207 72.2442 79.2495 75.1806 82.9795C73.7294 82.5316 72.3973 81.8117 70.9971 81.2505C70.2885 80.9671 69.2455 80.6156 68.7296 80.9217C64.8069 83.1892 60.9692 85.6097 56.8707 88.1323C59.0248 90.5415 59.0305 93.801 58.3162 97.2702C58.1802 97.9335 58.9625 99.1182 59.6484 99.5377C62.3354 101.278 65.232 102.701 67.902 104.475C69.9711 105.853 71.8701 105.609 74.8801 104.435L67.5902 99.4583C69.5629 99.6681 71.8814 99.9855 72.8338 101.301C75.1352 104.475 77.7145 104.668 81.1157 103.733C82.8163 103.273 83.8083 102.74 84.0918 100.983C84.4829 98.5457 85.8264 96.7543 87.8048 95.2351C90.7581 92.9677 90.6844 91.9927 87.8614 89.3284C86.6824 88.2211 85.507 87.1081 84.3355 85.9895L84.7323 85.4623L86.6313 86.2049C89.0405 83.2799 86.7447 81.6417 84.9818 79.7823ZM188.821 16.3894L188.77 15.8225C171.333 15.1876 153.902 14.5131 136.459 13.9348C133.211 13.8271 129.951 14.0879 126.323 14.1899C128.2 21.1057 129.889 27.347 131.641 33.8149L188.821 16.3894ZM158.822 99.1522L135.938 110.371L158.822 120.937V99.1522Z" fill="#00549A"></path>
          <path d="M62.6641 96.5842C62.7207 96.2668 62.7151 96.1024 62.7548 96.0911C66.3827 95.0934 68.0323 92.6502 68.072 88.9599C68.0866 88.7276 68.1584 88.5025 68.2811 88.3047C68.4037 88.1069 68.5734 87.9425 68.7749 87.8261C71.751 86.9475 74.7384 85.7004 77.7598 85.5586C78.9899 85.5076 80.3164 87.9565 81.6031 89.266L81.0816 89.7762C80.8322 89.7365 80.5147 89.7762 80.3504 89.6344C79.2676 88.6538 78.1793 86.7491 77.1759 86.8001C74.7894 86.9135 72.3745 87.7638 70.1354 88.7104C69.4041 89.0165 69.0017 90.4904 68.7579 91.5051C67.8396 95.5865 67.1707 96.2044 62.6641 96.5842Z" fill="#00549A"></path>
          <path d="M85.7754 90.6152C84.4659 96.1479 81.6032 97.2419 76.5581 94.1468C80.6736 95.6037 83.7006 94.3566 85.7754 90.6152Z" fill="#00549A"></path>
        </g>
        <defs>
          <clipPath id="clip0_8473_2681">
            <rect width="239.066" height="130" fill="white" transform="translate(0.467285 0.5)"></rect>
          </clipPath>
        </defs>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="save-2">
        <path d="M12.89 5.87988H5.10999C3.39999 5.87988 2 7.27987 2 8.98987V20.3499C2 21.7999 3.04 22.4199 4.31 21.7099L8.23999 19.5199C8.65999 19.2899 9.34 19.2899 9.75 19.5199L13.68 21.7099C14.95 22.4199 15.99 21.7999 15.99 20.3499V8.98987C16 7.27987 14.6 5.87988 12.89 5.87988Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16 8.98987V20.3499C16 21.7999 14.96 22.4099 13.69 21.7099L9.76001 19.5199C9.34001 19.2899 8.65999 19.2899 8.23999 19.5199L4.31 21.7099C3.04 22.4099 2 21.7999 2 20.3499V8.98987C2 7.27987 3.39999 5.87988 5.10999 5.87988H12.89C14.6 5.87988 16 7.27987 16 8.98987Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M22 5.10999V16.47C22 17.92 20.96 18.53 19.69 17.83L16 15.77V8.98999C16 7.27999 14.6 5.88 12.89 5.88H8V5.10999C8 3.39999 9.39999 2 11.11 2H18.89C20.6 2 22 3.39999 22 5.10999Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol version="1.0" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" viewBox="0 0 56.000000 38.000000" id="logo">
        <g transform="translate(0.000000,38.000000) scale(0.100000,-0.100000)" fill="#000000" stroke="none"></g>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" id="user-doctor">
        <g id="Layer_2">
          <g id="invisible_box">
            <rect width="48" height="48" fill="none"></rect>
          </g>
          <g id="Layer_4">
            <g>
              <circle cx="17" cy="35.5" r="1.5"></circle>
              <path d="M43,32.5V43a2,2,0,0,1-2,2H7a2,2,0,0,1-2-2V32.5a3,3,0,0,1,1.7-2.8h.1l7.4-3.4a2.8,2.8,0,0,1,1.3-.3v5.3a4.6,4.6,0,0,0-3,4.2,4.5,4.5,0,0,0,9,0,4.6,4.6,0,0,0-3-4.2V27l.5.3a9.9,9.9,0,0,0,10,0l.5-.3v3.7A6,6,0,0,0,25,36.5V39a2.5,2.5,0,0,0,2.5,2.5h1a1.5,1.5,0,0,0,0-3H28v-2a3,3,0,0,1,6,0v2h-.5a1.5,1.5,0,0,0,0,3h1A2.5,2.5,0,0,0,37,39V36.5a6,6,0,0,0-4.5-5.8V26a2.8,2.8,0,0,1,1.3.3l7.5,3.4A3,3,0,0,1,43,32.5Z"></path>
              <circle cx="24" cy="14" r="11"></circle>
            </g>
          </g>
        </g>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="microphone">
        <path d="M12 15.5C14.21 15.5 16 13.71 16 11.5V6C16 3.79 14.21 2 12 2C9.79 2 8 3.79 8 6V11.5C8 13.71 9.79 15.5 12 15.5Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M4.34998 9.65002V11.35C4.34998 15.57 7.77998 19 12 19C16.22 19 19.65 15.57 19.65 11.35V9.65002" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10.61 6.43C11.51 6.1 12.49 6.1 13.39 6.43" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M11.2 8.54995C11.73 8.40995 12.28 8.40995 12.81 8.54995" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 19V22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="play">
        <path d="M4 12V8.44002C4 4.02002 7.13 2.21002 10.96 4.42002L14.05 6.20002L17.14 7.98002C20.97 10.19 20.97 13.81 17.14 16.02L14.05 17.8L10.96 19.58C7.13 21.79 4 19.98 4 15.56V12Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="play-circle">
        <path d="M11.97 2C6.44997 2 1.96997 6.48 1.96997 12C1.96997 17.52 6.44997 22 11.97 22C17.49 22 21.97 17.52 21.97 12C21.97 6.48 17.5 2 11.97 2ZM14.97 14.23L12.07 15.9C11.71 16.11 11.31 16.21 10.92 16.21C10.52 16.21 10.13 16.11 9.76997 15.9C9.04997 15.48 8.61997 14.74 8.61997 13.9V10.55C8.61997 9.72 9.04997 8.97 9.76997 8.55C10.49 8.13 11.35 8.13 12.08 8.55L14.98 10.22C15.7 10.64 16.13 11.38 16.13 12.22C16.13 13.06 15.7 13.81 14.97 14.23Z"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="stop">
        <path d="M9.3 21H14.7C19.2 21 21 19.2 21 14.7V9.3C21 4.8 19.2 3 14.7 3H9.3C4.8 3 3 4.8 3 9.3V14.7C3 19.2 4.8 21 9.3 21Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="stop-circle">
        <path d="M11.97 2C6.44997 2 1.96997 6.48 1.96997 12C1.96997 17.52 6.44997 22 11.97 22C17.49 22 21.97 17.52 21.97 12C21.97 6.48 17.5 2 11.97 2ZM16.23 13.23C16.23 14.89 14.89 16.23 13.23 16.23H10.77C9.10997 16.23 7.76997 14.89 7.76997 13.23V10.77C7.76997 9.11 9.10997 7.77 10.77 7.77H13.23C14.89 7.77 16.23 9.11 16.23 10.77V13.23Z"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="pause">
        <path d="M10.65 19.11V4.89C10.65 3.54 10.08 3 8.64 3H5.01C3.57 3 3 3.54 3 4.89V19.11C3 20.46 3.57 21 5.01 21H8.64C10.08 21 10.65 20.46 10.65 19.11Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M21 19.11V4.89C21 3.54 20.43 3 18.99 3H15.36C13.93 3 13.35 3.54 13.35 4.89V19.11C13.35 20.46 13.92 21 15.36 21H18.99C20.43 21 21 20.46 21 19.11Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="pause-circle">
        <path d="M11.97 2C6.44997 2 1.96997 6.48 1.96997 12C1.96997 17.52 6.44997 22 11.97 22C17.49 22 21.97 17.52 21.97 12C21.97 6.48 17.5 2 11.97 2ZM10.72 15.03C10.72 15.51 10.52 15.7 10.01 15.7H8.70997C8.19997 15.7 7.99997 15.51 7.99997 15.03V8.97C7.99997 8.49 8.19997 8.3 8.70997 8.3H9.99997C10.51 8.3 10.71 8.49 10.71 8.97V15.03H10.72ZM16 15.03C16 15.51 15.8 15.7 15.29 15.7H14C13.49 15.7 13.29 15.51 13.29 15.03V8.97C13.29 8.49 13.49 8.3 14 8.3H15.29C15.8 8.3 16 8.49 16 8.97V15.03Z"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="record">
        <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="record-circle">
        <path d="M11.97 2C6.44997 2 1.96997 6.48 1.96997 12C1.96997 17.52 6.44997 22 11.97 22C17.49 22 21.97 17.52 21.97 12C21.97 6.48 17.5 2 11.97 2ZM12 16.23C9.65997 16.23 7.76997 14.34 7.76997 12C7.76997 9.66 9.65997 7.77 12 7.77C14.34 7.77 16.23 9.66 16.23 12C16.23 14.34 14.34 16.23 12 16.23Z"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="security-safe">
        <path d="M20.91 11.12C20.91 16.01 17.36 20.59 12.51 21.93C12.18 22.02 11.82 22.02 11.49 21.93C6.63996 20.59 3.08997 16.01 3.08997 11.12V6.73003C3.08997 5.91003 3.70998 4.98004 4.47998 4.67004L10.05 2.39007C11.3 1.88007 12.71 1.88007 13.96 2.39007L19.53 4.67004C20.29 4.98004 20.92 5.91003 20.92 6.73003L20.91 11.12Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 12.5C13.1046 12.5 14 11.6046 14 10.5C14 9.39543 13.1046 8.5 12 8.5C10.8954 8.5 10 9.39543 10 10.5C10 11.6046 10.8954 12.5 12 12.5Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M12 12.5V15.5" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="message">
        <path d="M8.5 10.5H15.5" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M7 18.4299H11L15.45 21.39C16.11 21.83 17 21.3599 17 20.5599V18.4299C20 18.4299 22 16.4299 22 13.4299V7.42993C22 4.42993 20 2.42993 17 2.42993H7C4 2.42993 2 4.42993 2 7.42993V13.4299C2 16.4299 4 18.4299 7 18.4299Z" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
      <symbol fill="none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" id="volume">
        <path d="M2 10V14C2 16 3 17 5 17H6.43C6.8 17 7.17 17.11 7.49 17.3L10.41 19.13C12.93 20.71 15 19.56 15 16.59V7.41003C15 4.43003 12.93 3.29003 10.41 4.87003L7.49 6.70003C7.17 6.89003 6.8 7.00003 6.43 7.00003H5C3 7.00003 2 8.00003 2 10Z" stroke-width="1.5"></path>
        <path d="M18 8C19.78 10.37 19.78 13.63 18 16" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M19.83 5.5C22.72 9.35 22.72 14.65 19.83 18.5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
      </symbol>
    </svg>
  `,
    standalone: true
})
export class SvgIconsComponent {}
