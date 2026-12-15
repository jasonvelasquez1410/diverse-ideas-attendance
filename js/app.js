/**
 * DevTrack - Main Application Controller with PIN Security & Rate Confidentiality
 */

document.addEventListener('DOMContentLoaded', () => {
  const store = window.DevStore;
  const attendance = window.DevAttendance;
  const payroll = window.DevPayroll;
  const exporter = window.DevExport;

  // DOM Elements - Navigation & Header
  const navTabs = document.querySelectorAll('.nav-tab');
  const tabPanes = document.querySelectorAll('.tab-pane');
  const headerLiveTime = document.getElementById('header-live-time');
  const btnHeaderAuthSwitch = document.getElementById('btn-header-auth-switch');
  const headerUserAvatar = document.getElementById('header-user-avatar');
  const headerUserName = document.getElementById('header-user-name');
  const headerUserRoleBadge = document.getElementById('header-user-role-badge');
  const btnLogout = document.getElementById('btn-logout');
  const btnHeaderChangePin = document.getElementById('btn-header-change-pin');
  const btnHeaderGuide = document.getElementById('btn-header-guide');
  const modalManagerGuide = document.getElementById('modal-manager-guide');
  const btnOpenGuideModalFromSettings = document.getElementById('btn-open-guide-modal-from-settings');
  const btnCloseManagerGuide = document.getElementById('btn-close-manager-guide');
  const btnCloseManagerGuideFooter = document.getElementById('btn-close-manager-guide-footer');
  const btnCopyStaffMsg = document.getElementById('btn-copy-staff-msg');
  const btnCopyStaffMsgModal = document.getElementById('btn-copy-staff-msg-modal');
  const modalChangePin = document.getElementById('modal-change-pin');
  const formChangePin = document.getElementById('form-change-pin');
  const btnCloseChangePin = document.getElementById('btn-close-change-pin');
  const btnCancelChangePin = document.getElementById('btn-cancel-change-pin');
  const inputCurrentPin = document.getElementById('input-current-pin');
  const inputNewPin = document.getElementById('input-new-pin');
  const inputConfirmPin = document.getElementById('input-confirm-pin');
  const changePinAlert = document.getElementById('change-pin-alert');
  const changePinModalTitle = document.getElementById('change-pin-modal-title');
  const changePinModalUser = document.getElementById('change-pin-modal-user');
  const syncStatusIndicator = document.getElementById('sync-status-indicator');
  const syncStatusDot = document.getElementById('sync-status-dot');
  const syncStatusText = document.getElementById('sync-status-text');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');

  // DOM Elements - Auth Lock Overlay
  const authLockScreen = document.getElementById('auth-lock-screen');
  const authDevGrid = document.getElementById('auth-dev-grid');
  const authPinForm = document.getElementById('auth-pin-form');
  const authPinInput = document.getElementById('auth-pin-input');
  const authErrorMsg = document.getElementById('auth-error-msg');
  const btnAdminLoginModal = document.getElementById('btn-admin-login-modal');
  let selectedAuthDevId = null;

  // DOM Elements - Terminal / Clock View
  const terminalDevSelect = document.getElementById('terminal-dev-select');
  const cardDevSelect = document.getElementById('card-dev-select');
  const cardDevSelectContainer = document.getElementById('card-dev-select-container');
  const pillModeOnsite = document.getElementById('pill-mode-onsite');
  const pillModeWfh = document.getElementById('pill-mode-wfh');
  const pillModeSaturday = document.getElementById('pill-mode-saturday');
  const modalClockinMode = document.getElementById('modal-clockin-mode');
  const btnCloseClockinMode = document.getElementById('btn-close-clockin-mode');
  const btnCancelClockinMode = document.getElementById('btn-cancel-clockin-mode');
  const btnChoiceOnsite = document.getElementById('btn-choice-onsite');
  const btnChoiceWfh = document.getElementById('btn-choice-wfh');
  const btnChoiceSaturday = document.getElementById('btn-choice-saturday');
  const clockinModalDevSubtitle = document.getElementById('clockin-modal-dev-subtitle');
  const modalLocationHelp = document.getElementById('modal-location-help');
  const btnCloseLocationHelp = document.getElementById('btn-close-location-help');
  const btnCloseLocationHelpFooter = document.getElementById('btn-close-location-help-footer');
  const btnLocationFallbackWfh = document.getElementById('btn-location-fallback-wfh');
  const btnLocationRetryGpsMain = document.getElementById('btn-location-retry-gps-main');
  const btnLocationRetryGps = document.getElementById('btn-location-retry-gps');
  const btnLocationForceOnsite = document.getElementById('btn-location-force-onsite');
  const btnOpenInChromeIntent = document.getElementById('btn-open-in-chrome-intent');
  const btnOpenLocationHelp = document.getElementById('btn-open-location-help');
  const locationHelpErrorText = document.getElementById('location-help-error-text');
  const terminalBreakType = document.getElementById('terminal-break-type');
  const terminalBreakAlert = document.getElementById('terminal-break-alert');
  const terminalBreakAlertIcon = document.getElementById('terminal-break-alert-icon');
  const terminalBreakAlertTitle = document.getElementById('terminal-break-alert-title');
  const terminalBreakAlertDesc = document.getElementById('terminal-break-alert-desc');
  const btnQuickEndBreak = document.getElementById('btn-quick-end-break');
  const terminalDevAvatar = document.getElementById('terminal-dev-avatar');
  const terminalDevName = document.getElementById('terminal-dev-name');
  const terminalDevRole = document.getElementById('terminal-dev-role');
  const terminalDevRate = document.getElementById('terminal-dev-rate');
  const terminalStatusBadge = document.getElementById('terminal-status-badge');
  const terminalTimerDigits = document.getElementById('terminal-timer-digits');
  const terminalWorkedVal = document.getElementById('terminal-worked-val');
  const terminalBreakVal = document.getElementById('terminal-break-val');
  const terminalEarningsVal = document.getElementById('terminal-earnings-val');
  const terminalLocationSelect = document.getElementById('terminal-location-select');
  const terminalProjectSelect = document.getElementById('terminal-project-select');
  const terminalTaskNotes = document.getElementById('terminal-task-notes');
  const btnClockIn = document.getElementById('btn-clock-in');
  const btnBreak = document.getElementById('btn-break');
  const btnClockOut = document.getElementById('btn-clock-out');
  const todayActivityList = document.getElementById('today-activity-list');

  // DOM Elements - DTR Log
  const dtrTimeIn = document.getElementById('dtr-time-in');
  const dtrDateIn = document.getElementById('dtr-date-in');
  const dtrBreakTime = document.getElementById('dtr-break-time');
  const dtrBreakStatus = document.getElementById('dtr-break-status');
  const dtrTimeOut = document.getElementById('dtr-time-out');
  const dtrDateOut = document.getElementById('dtr-date-out');
  const dtrTotalRendered = document.getElementById('dtr-total-rendered');
  const dtrShiftStatus = document.getElementById('dtr-shift-status');

  // DOM Elements - Attendance View
  const attendanceGrid = document.getElementById('attendance-grid');
  const statOnlineDevs = document.getElementById('stat-online-devs');
  const statTodayHours = document.getElementById('stat-today-hours');
  const statTodayPayroll = document.getElementById('stat-today-payroll');

  // DOM Elements - Timesheet / Payroll View
  const payrollDateFilter = document.getElementById('payroll-date-filter');
  const payrollDevFilter = document.getElementById('payroll-dev-filter');
  const payrollProjectFilter = document.getElementById('payroll-project-filter');
  const customDateRangeContainer = document.getElementById('custom-date-range-container');
  const customStartDate = document.getElementById('custom-start-date');
  const customEndDate = document.getElementById('custom-end-date');
  const timesheetTableBody = document.getElementById('timesheet-table-body');
  const summaryTotalHours = document.getElementById('summary-total-hours');
  const summaryTotalPayroll = document.getElementById('summary-total-payroll');
  const summaryTotalPayrollPhp = document.getElementById('summary-total-payroll-php');
  const summaryTotalSessions = document.getElementById('summary-total-sessions');
  const summaryAvgRate = document.getElementById('summary-avg-rate');
  const summaryAvgRatePhp = document.getElementById('summary-avg-rate-php');
  const btnExportCsv = document.getElementById('btn-export-csv');
  const btnPrintReport = document.getElementById('btn-print-report');
  const btnOpenManualEntry = document.getElementById('btn-open-manual-entry');

  // Forex & Real-Time Conversion Elements
  const exchangeRateDisplay = document.getElementById('exchange-rate-display');
  const exchangeSourceBadge = document.getElementById('exchange-source-badge');
  const exchangeLastUpdated = document.getElementById('exchange-last-updated');
  const btnRefreshExchangeRate = document.getElementById('btn-refresh-exchange-rate');
  const btnCustomExchangeRate = document.getElementById('btn-custom-exchange-rate');

  // Bottom Real-Time Conversion Summary Elements
  const bottomConversionCard = document.getElementById('bottom-conversion-card');
  const bottomActiveRateBadge = document.getElementById('bottom-active-rate-badge');
  const bottomUsdTotal = document.getElementById('bottom-usd-total');
  const bottomPhpTotal = document.getElementById('bottom-php-total');
  const bottomPhpAvgRate = document.getElementById('bottom-php-avg-rate');
  const bottomHoursCount = document.getElementById('bottom-hours-count');
  const bottomDevBreakdownGrid = document.getElementById('bottom-dev-breakdown-grid');

  // Custom Forex Modal Elements
  const modalCustomRate = document.getElementById('modal-custom-rate');
  const formCustomRate = document.getElementById('form-custom-rate');
  const inputCustomRate = document.getElementById('input-custom-rate');
  const btnCloseCustomRate = document.getElementById('btn-close-custom-rate');
  const btnCancelCustomRate = document.getElementById('btn-cancel-custom-rate');
  const btnFetchLiveForex = document.getElementById('btn-fetch-live-forex');
  const btnDefaultForex = document.getElementById('btn-default-forex');

  // Payslip Modal Elements
  const modalPayslipPreview = document.getElementById('modal-payslip-preview');
  const btnClosePayslip = document.getElementById('btn-close-payslip');
  const btnClosePayslipFooter = document.getElementById('btn-close-payslip-footer');
  const btnPrintPayslipDirect = document.getElementById('btn-print-payslip-direct');
  const payslipEmpName = document.getElementById('payslip-emp-name');
  const payslipEmpRole = document.getElementById('payslip-emp-role');
  const payslipPeriodDates = document.getElementById('payslip-period-dates');
  const payslipRateApplied = document.getElementById('payslip-rate-applied');
  const payslipBreakdownRows = document.getElementById('payslip-breakdown-rows');
  const payslipNetUsd = document.getElementById('payslip-net-usd');
  const payslipNetPhp = document.getElementById('payslip-net-php');
  const payslipVoucherNo = document.getElementById('payslip-voucher-no');
  const payslipTabBtnStatement = document.getElementById('payslip-tab-btn-statement');
  const payslipTabBtnHistory = document.getElementById('payslip-tab-btn-history');
  const payslipPrintableContent = document.getElementById('payslip-printable-content');
  const payslipHistoryContent = document.getElementById('payslip-history-content');
  const payslipPeriodPreset = document.getElementById('payslip-period-preset');
  const payslipStartDate = document.getElementById('payslip-start-date');
  const payslipEndDate = document.getElementById('payslip-end-date');
  const btnPayslipApplyDates = document.getElementById('btn-payslip-apply-dates');
  const payslipHistoryTableBody = document.getElementById('payslip-history-table-body');
  const payslipHistoryCount = document.getElementById('payslip-history-count');
  const payslipDevBadgeStatic = document.getElementById('payslip-dev-badge-static');
  const payslipSelectDev = document.getElementById('payslip-select-dev');

  // Certificate of Employment (COE) Modal Elements (Admin Exclusive)
  const modalCoePreview = document.getElementById('modal-coe-preview');
  const btnCloseCoe = document.getElementById('btn-close-coe');
  const btnCloseCoeFooter = document.getElementById('btn-close-coe-footer');
  const btnPrintCoeDirect = document.getElementById('btn-print-coe-direct');
  const btnOpenCoeModal = document.getElementById('btn-open-coe-modal');
  const btnQuickRunCoe = document.getElementById('btn-quick-run-coe');
  const btnCardMyCoe = document.getElementById('btn-card-my-coe');

  // DOM Elements - Settings View
  const settingsDevTableBody = document.getElementById('settings-dev-table-body');
  const settingsProjectTableBody = document.getElementById('settings-project-table-body');
  const btnOpenAddDev = document.getElementById('btn-open-add-dev');
  const btnOpenAddProject = document.getElementById('btn-open-add-project');
  const btnExportBackup = document.getElementById('btn-export-backup');
  const btnTriggerImport = document.getElementById('btn-trigger-import');
  const fileImportInput = document.getElementById('file-import-input');
  const btnResetData = document.getElementById('btn-reset-data');

  // Toast Container
  const toastContainer = document.getElementById('toast-container');

  // PayDay / Sprout Dashboard & Greeting Elements
  const btnApplyDropdownToggle = document.getElementById('btn-apply-dropdown-toggle');
  const applyMenuDropdown = document.getElementById('apply-menu-dropdown');
  const paydayRecentTimelogs = document.getElementById('payday-recent-timelogs');
  const myStuffPendingList = document.getElementById('my-stuff-pending-list');
  const greetingTodayDate = document.getElementById('greeting-today-date');

  // ==========================================
  // 1. Authentication & PIN Security Engine
  // ==========================================
  function checkAuth() {
    const auth = store ? store.getAuth() : null;
    if (!auth || !auth.isAuthenticated) {
      renderAuthLockScreen();
      if (authLockScreen) {
        authLockScreen.style.setProperty('display', 'flex', 'important');
      }
      if (btnHeaderGuide) btnHeaderGuide.style.display = 'none';
    } else {
      if (authLockScreen) {
        authLockScreen.style.setProperty('display', 'none', 'important');
      }
      try {
        updateHeaderAuthProfile();
        renderClockTerminal();
        renderPaydayWidgets();
      } catch (e) {
        console.warn('checkAuth render error:', e);
      }
    }
  }

  function selectAuthDev(devId) {
    selectedAuthDevId = devId;
    document.querySelectorAll('.auth-dev-btn').forEach(b => {
      if (b.getAttribute('data-dev-id') === devId) {
        b.classList.add('selected');
      } else {
        b.classList.remove('selected');
      }
    });
    if (authPinInput) {
      const dev = (devId && devId !== 'admin') ? store.getDeveloperById(devId) : null;
      const name = devId === 'admin' ? 'Administrator' : (dev ? dev.name.split(' ')[0] : 'Staff');
      authPinInput.placeholder = `Type PIN for ${name}`;
      authPinInput.focus();
    }
  }
  window.selectAuthDev = selectAuthDev;

  function renderAuthLockScreen(preserveInput = false) {
    if (!authDevGrid) return;
    const state = store ? store.getState() : null;
    const devs = (state && Array.isArray(state.developers) && state.developers.length > 0)
      ? state.developers
      : (window.DEFAULT_INITIAL_STATE ? window.DEFAULT_INITIAL_STATE.developers : []);
    
    const existingVal = authPinInput ? authPinInput.value : '';
    const currentSelected = selectedAuthDevId || 'admin';

    authDevGrid.innerHTML = '';
    if (authErrorMsg && !preserveInput) authErrorMsg.textContent = '';
    if (authPinInput && !preserveInput) authPinInput.value = '';
    selectedAuthDevId = currentSelected;

    // 1. Admin Master Profile Button (PIN hidden for security)
    const adminBtn = document.createElement('button');
    adminBtn.type = 'button';
    adminBtn.className = `auth-dev-btn ${selectedAuthDevId === 'admin' ? 'selected' : ''}`;
    adminBtn.setAttribute('data-dev-id', 'admin');
    adminBtn.innerHTML = `
      <div style="width: 28px; height: 28px; border-radius: 50%; background: #ec4899; display: flex; align-items: center; justify-content: center; font-size: 0.72rem; font-weight: 700; color: white; box-shadow: 0 0 10px rgba(236,72,153,0.5);">
        ADM
      </div>
      <div style="display: flex; flex-direction: column; text-align: left; line-height: 1.15;">
        <span style="font-weight: 700; color: #f472b6;">Administrator</span>
        <span style="font-size: 0.65rem; color: var(--text-muted);">Confidential Access 🔒</span>
      </div>
    `;
    adminBtn.addEventListener('click', () => {
      selectAuthDev('admin');
    });
    authDevGrid.appendChild(adminBtn);

    // 2. Developer Profile Buttons (PIN hidden for security)
    devs.forEach(dev => {
      if (!dev) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'auth-dev-btn';
      btn.setAttribute('data-dev-id', dev.id);
      
      const rawName = dev.name || 'Developer';
      const displayName = rawName.includes(',') 
        ? `${rawName.split(',')[1].trim()} ${rawName.split(',')[0].trim()}` 
        : rawName;
      const rolePrefix = (dev.role && typeof dev.role === 'string') ? dev.role.split(' ')[0] : 'Software';
      const initials = dev.initials || (rawName ? rawName.slice(0, 2).toUpperCase() : 'DV');
      const avatarColor = dev.avatarColor || '#6366f1';

      btn.innerHTML = `
        <div style="width: 28px; height: 28px; border-radius: 50%; background: ${avatarColor}; display: flex; align-items: center; justify-content: center; font-size: 0.72rem; font-weight: 700; color: white;">
          ${initials}
        </div>
        <div style="display: flex; flex-direction: column; text-align: left; line-height: 1.15; overflow: hidden;">
          <span style="font-weight: 600; font-size: 0.82rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 120px;" title="${displayName}">${displayName}</span>
          <span style="font-size: 0.65rem; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 120px;">${rolePrefix} Developer</span>
        </div>
      `;

      btn.addEventListener('click', () => {
        selectAuthDev(dev.id);
      });

      authDevGrid.appendChild(btn);
    });

    if (authPinInput) {
      setTimeout(() => { authPinInput.focus(); }, 100);
    }
  }

  function handleSuccessfulAuth(msg = '') {
    if (authLockScreen) {
      authLockScreen.style.setProperty('display', 'none', 'important');
    }
    if (authPinInput) {
      authPinInput.value = '';
    }
    if (authErrorMsg) {
      authErrorMsg.textContent = '';
    }
    if (msg) {
      showToast(msg, 'success');
    }
    try {
      updateHeaderAuthProfile();
    } catch (e) {
      console.warn('updateHeaderAuthProfile error:', e);
    }
    try {
      renderAll();
    } catch (e) {
      console.warn('renderAll error:', e);
    }
  }

  function processPinLogin() {
    const pin = (authPinInput ? authPinInput.value : '').trim();
    if (!pin) return;

    // MASTER OVERRIDE: Entering Master PIN (1410 or 0104) ALWAYS logs in as Administrator regardless of button selected!
    if (store.isAdminPin(pin)) {
      const result = store.loginAdmin(pin);
      if (result && result.success) {
        selectedAuthDevId = 'admin';
        handleSuccessfulAuth('👑 Welcome, Administrator (Management Mode)');
        return;
      }
    }

    // Developer / Staff login with Smart PIN Auto-Match & Default Fallback
    const result = store.loginDeveloper(selectedAuthDevId, pin);
    if (result && result.success) {
      handleSuccessfulAuth(`Welcome, ${result.dev.name}!`);
    } else {
      const targetDev = (selectedAuthDevId && selectedAuthDevId !== 'admin') ? store.getDeveloperById(selectedAuthDevId) : null;
      const devName = targetDev ? targetDev.name.split(' ')[0] : null;
      if (authErrorMsg) {
        authErrorMsg.textContent = devName ? `❌ Incorrect PIN for ${devName}.` : `❌ Incorrect PIN code entered.`;
      }
      if (authPinInput) {
        authPinInput.value = '';
        authPinInput.focus();
      }
    }
  }
  window.processPinLogin = processPinLogin;

  authPinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    processPinLogin();
  });

  // Auto-submit instantly as soon as 4 digits are entered
  authPinInput.addEventListener('input', () => {
    if (authPinInput.value.length === 4) {
      processPinLogin();
    }
  });

  if (btnAdminLoginModal) {
    btnAdminLoginModal.addEventListener('click', () => {
      const pin = prompt('Enter Admin Master PIN (1410 or 0104):');
      if (pin !== null) {
        const result = store.loginAdmin(pin.trim());
        if (result && result.success) {
          handleSuccessfulAuth('Unlocked Admin Mode (Full Payroll & Rates Access)');
        } else {
          alert('❌ Access Denied: Incorrect Admin PIN.');
        }
      }
    });
  }

  function updateHeaderAuthProfile() {
    const auth = store.getAuth();
    const btnCardPayslip = document.getElementById('btn-card-my-payslip');
    const btnHeaderChangePin = document.getElementById('btn-header-change-pin');

    if (auth && auth.isAuthenticated && auth.role === 'admin') {
      headerUserAvatar.textContent = 'ADM';
      headerUserAvatar.style.background = '#ec4899';
      headerUserName.textContent = 'Administrator';
      headerUserRoleBadge.textContent = 'ADMIN';
      headerUserRoleBadge.style.background = 'rgba(236, 72, 153, 0.2)';
      headerUserRoleBadge.style.color = '#f472b6';
      // Manager Guide is ONLY visible for Admin (Master PIN 1410)
      if (btnHeaderGuide) {
        btnHeaderGuide.style.display = 'inline-flex';
      }
      // Payslip & COE generation buttons
      if (btnCardPayslip) {
        btnCardPayslip.style.display = 'inline-flex';
        btnCardPayslip.innerHTML = '📄 Staff Payslips';
        btnCardPayslip.title = 'Admin: View, filter date range, and generate staff payslips';
      }
      if (btnCardMyCoe) {
        btnCardMyCoe.style.display = 'inline-flex';
      }
      if (btnHeaderChangePin) {
        btnHeaderChangePin.style.display = 'inline-flex';
      }
    } else if (auth && auth.isAuthenticated && auth.role === 'developer' && auth.devId) {
      const dev = store.getDeveloperById(auth.devId);
      if (dev) {
        headerUserAvatar.textContent = dev.initials;
        headerUserAvatar.style.background = dev.avatarColor;
        headerUserName.textContent = dev.name;
        headerUserRoleBadge.textContent = 'DEV';
        headerUserRoleBadge.style.background = 'rgba(99, 102, 241, 0.2)';
        headerUserRoleBadge.style.color = 'var(--accent-cyan)';
      }
      if (btnHeaderGuide) {
        btnHeaderGuide.style.display = 'none';
      }
      // Allow developer to view & generate their own payslips & history for any date range
      if (btnCardPayslip) {
        btnCardPayslip.style.display = 'inline-flex';
        btnCardPayslip.innerHTML = '📄 My Payslip & History';
        btnCardPayslip.title = 'Generate your official payslip from any date range or view past computed cycles';
      }
      if (btnCardMyCoe) {
        btnCardMyCoe.style.display = 'none';
      }
      if (btnHeaderChangePin) {
        btnHeaderChangePin.style.display = 'inline-flex';
      }
    } else {
      // Locked state
      headerUserAvatar.textContent = '🔒';
      headerUserAvatar.style.background = 'var(--bg-tertiary)';
      headerUserName.textContent = 'Locked (Enter PIN)';
      headerUserRoleBadge.textContent = 'LOCKED';
      headerUserRoleBadge.style.background = 'rgba(148, 163, 184, 0.2)';
      headerUserRoleBadge.style.color = 'var(--text-muted)';
      if (btnHeaderGuide) btnHeaderGuide.style.display = 'none';
      if (btnCardPayslip) btnCardPayslip.style.display = 'none';
      if (btnHeaderChangePin) btnHeaderChangePin.style.display = 'none';
    }
  }

  btnLogout.addEventListener('click', () => {
    store.logout();
    showToast('Locked. Please enter PIN to access.', 'info');
    checkAuth();
  });

  btnHeaderAuthSwitch.addEventListener('click', () => {
    store.logout();
    checkAuth();
  });

  // ==========================================
  // 2. Header Live Clock & Theme Toggle
  // ==========================================
  function initHeaderClock() {
    const liveDateEl = document.getElementById('sprout-live-date');
    const liveTimeEl = document.getElementById('sprout-live-time');
    
    function updateClock() {
      const now = new Date();
      const options = {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      if(headerLiveTime) {
        headerLiveTime.textContent = now.toLocaleDateString('en-US', options);
      }
      if (liveDateEl) {
        liveDateEl.textContent = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      }
      if (liveTimeEl) {
        liveTimeEl.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      }
    }
    updateClock();
    setInterval(updateClock, 1000);
  }

  function initTheme() {
    const savedTheme = localStorage.getItem('devtrack_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = savedTheme === 'light'
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    }
  }

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('devtrack_theme', newTheme);
    themeToggleBtn.innerHTML = newTheme === 'light' 
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    showToast(`Switched to ${newTheme.toUpperCase()} mode`, 'info');
  });

  initTheme();

  // ==========================================
  // 3. Navigation Tabs
  // ==========================================
  navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPaneId = tab.getAttribute('data-tab');

      // Restrict Settings tab to Admin
      if (targetPaneId === 'tab-settings' && !store.isAdmin()) {
        const pin = prompt('Team & Rates configuration is confidential.\nEnter Admin Master PIN (1410 or 0104) to access:');
        if (pin && store.isAdminPin(pin)) {
          store.loginAdmin(pin);
          updateHeaderAuthProfile();
        } else {
          alert('Access denied. Admin PIN required.');
          return;
        }
      }

      navTabs.forEach(t => t.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetPane = document.getElementById(targetPaneId);
      if (targetPane) targetPane.classList.add('active');

      if (targetPaneId === 'tab-attendance') renderAttendanceBoard();
      if (targetPaneId === 'tab-leaves') renderLeavesAndRequests();
      if (targetPaneId === 'tab-payroll') renderTimesheetsAndPayroll();
      if (targetPaneId === 'tab-settings') renderSettings();
    });
  });

  // ==========================================
  // 4. Clock Terminal View (Confidential to Active Developer)
  // ==========================================
  function renderEmployeeDropdown() {
    const developers = store.getState().developers;
    const auth = store.getAuth();
    const isAdmin = store.isAdmin();
    const activeDev = store.getActiveDeveloper();

    // Only show employee selector dropdown in Admin mode
    if (cardDevSelectContainer) {
      cardDevSelectContainer.style.display = isAdmin ? 'flex' : 'none';
    }

    [terminalDevSelect, cardDevSelect].forEach(sel => {
      if (!sel) return;
      sel.innerHTML = '';
      developers.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d.id;
        const cleanName = d.name.includes(',') ? `${d.name.split(',')[1].trim()} ${d.name.split(',')[0].trim()}` : d.name;
        opt.textContent = `👤 ${cleanName} (${d.role.split(' ')[0]})`;
        if (activeDev && d.id === activeDev.id) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.disabled = !isAdmin;
    });
  }

  // Reusable Project Select Populator with '+ Add New Project' Option
  function populateProjectSelect(selectEl, selectedProjId = null, includeAddOption = true) {
    if (!selectEl) return;
    const projects = store.getProjects();
    selectEl.innerHTML = '';

    projects.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = (p.code && p.code !== 'GEN') ? `[${p.code}] ${p.name}` : p.name;
      if (selectedProjId && p.id === selectedProjId) {
        opt.selected = true;
      }
      selectEl.appendChild(opt);
    });

    if (includeAddOption) {
      const addOpt = document.createElement('option');
      addOpt.value = '__add_new__';
      addOpt.textContent = '➕ + Add New Project...';
      addOpt.style.fontWeight = 'bold';
      addOpt.style.color = '#6366f1';
      selectEl.appendChild(addOpt);
    }

    if (selectedProjId && projects.some(p => p.id === selectedProjId)) {
      selectEl.value = selectedProjId;
    } else if (projects.length > 0 && !selectedProjId) {
      selectEl.value = projects[0].id;
    }
  }

  function attachProjectAddListener(selectEl) {
    if (!selectEl || selectEl.dataset.projectListenerAttached) return;
    selectEl.dataset.projectListenerAttached = 'true';
    let previousValue = selectEl.value;

    selectEl.addEventListener('focus', () => {
      if (selectEl.value !== '__add_new__') {
        previousValue = selectEl.value;
      }
    });

    selectEl.addEventListener('change', () => {
      if (selectEl.value === '__add_new__') {
        window.quickAddNewProject(selectEl, previousValue);
      } else {
        previousValue = selectEl.value;
      }
    });
  }

  window.quickAddNewProject = function(targetSelectEl = null, fallbackVal = null) {
    const name = prompt('➕ Enter New Project Name (e.g. Mobile App Optimization):');
    if (!name || !name.trim()) {
      if (targetSelectEl && fallbackVal) {
        targetSelectEl.value = fallbackVal;
      }
      return null;
    }
    const trimmedName = name.trim();
    const words = trimmedName.split(/\s+/).filter(Boolean);
    let code = words.length > 1 
      ? words.map(w => w[0]).join('').toUpperCase().slice(0, 6) 
      : trimmedName.slice(0, 4).toUpperCase();

    const customCode = prompt(`Enter Project Code / Tag (Default: ${code}):`, code);
    if (customCode && customCode.trim()) {
      code = customCode.trim().toUpperCase();
    }

    const newProj = store.addProject(trimmedName, code, 'Added via project dropdown', 'Active');
    showToast(`✅ Created project [${code}] ${trimmedName}!`, 'success');
    renderAll();

    if (targetSelectEl) {
      populateProjectSelect(targetSelectEl, newProj.id, true);
      targetSelectEl.value = newProj.id;
    }
    return newProj;
  };

  function renderProjectDropdowns() {
    const projects = store.getProjects();
    
    // 1. Terminal Project Select (Dashboard)
    if (terminalProjectSelect) {
      const currentVal = terminalProjectSelect.value;
      populateProjectSelect(terminalProjectSelect, currentVal, true);
      attachProjectAddListener(terminalProjectSelect);
    }

    // 2. Payroll Project Filter
    if (payrollProjectFilter) {
      const currentFilter = payrollProjectFilter.value;
      payrollProjectFilter.innerHTML = '<option value="all">All Projects</option>';
      projects.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = `[${p.code}] ${p.name}`;
        payrollProjectFilter.appendChild(opt);
      });
      if (currentFilter && (currentFilter === 'all' || projects.some(p => p.id === currentFilter))) {
        payrollProjectFilter.value = currentFilter;
      }
    }
  }

  function setWorkMode(mode) {
    if (terminalLocationSelect) {
      terminalLocationSelect.value = (mode === 'onsite') ? 'onsite' : 'wfh';
    }
    if (pillModeOnsite) pillModeOnsite.className = mode === 'onsite' ? 'work-mode-pill-btn active' : 'work-mode-pill-btn';
    if (pillModeWfh) pillModeWfh.className = mode === 'wfh' ? 'work-mode-pill-btn active-wfh' : 'work-mode-pill-btn';
    if (pillModeSaturday) pillModeSaturday.className = mode === 'saturday' ? 'work-mode-pill-btn active-saturday' : 'work-mode-pill-btn';

    updateTerminalGpsStatus();
  }

  function setDefaultWorkLocation() {
    setWorkMode('onsite');
  }

  function renderClockTerminal() {
    const activeDev = store.getActiveDeveloper();
    if (!activeDev) return;

    if (terminalDevAvatar) {
      terminalDevAvatar.textContent = activeDev.initials || 'DV';
      terminalDevAvatar.style.background = activeDev.avatarColor || '#6366f1';
    }
    if (terminalDevName) terminalDevName.textContent = activeDev.name || 'Developer';
    if (terminalDevRole) terminalDevRole.textContent = activeDev.role || 'Software Developer';
    if (terminalDevRate) terminalDevRate.textContent = `Rate: Confidential 🔒`;

    try {
      renderEmployeeDropdown();
    } catch (e) {
      console.warn('renderEmployeeDropdown error:', e);
    }

    try {
      renderPaydayWidgets();
    } catch (e) {
      console.warn('renderPaydayWidgets error:', e);
    }

    // Check today's logged records for active developer
    const todayStr = store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
    const todayRecords = store.getState().attendanceRecords.filter(r => r.developerId === activeDev.id && r.date === todayStr);

    const isCurrentlyActive = activeDev.status === 'working' || activeDev.status === 'break' || (activeDev.activeSession && activeDev.activeSession.startTime);

    if (isCurrentlyActive) {
      if (terminalStatusBadge) {
        if (activeDev.status === 'break') {
          terminalStatusBadge.className = 'badge badge-break';
          terminalStatusBadge.innerHTML = `<span class="badge-dot"></span> On Scheduled Break`;
        } else {
          terminalStatusBadge.className = 'badge badge-working';
          terminalStatusBadge.innerHTML = `<span class="badge-dot"></span> Present (Working)`;
        }
      }
      if (btnClockIn) btnClockIn.disabled = true;
      if (btnClockOut) btnClockOut.disabled = false;
      if (btnBreak) btnBreak.disabled = false;

      if (activeDev.activeSession) {
        const inDate = new Date(activeDev.activeSession.startTime);
        if (dtrTimeIn) dtrTimeIn.textContent = inDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        if (dtrDateIn) dtrDateIn.textContent = `Logged at ${inDate.toLocaleDateString()} (${(activeDev.activeSession.workLocation || 'onsite').toUpperCase()})`;
        if (dtrTimeOut) dtrTimeOut.textContent = '--:--:--';
        if (dtrDateOut) dtrDateOut.textContent = 'Shift ongoing';

        if (terminalProjectSelect) terminalProjectSelect.value = activeDev.activeSession.projectId || 'proj-1';
        if (terminalTaskNotes) terminalTaskNotes.value = activeDev.activeSession.taskNote || '';
        if (terminalLocationSelect && activeDev.activeSession.workLocation) {
          terminalLocationSelect.value = activeDev.activeSession.workLocation;
        }
      }
    } else {
      if (terminalStatusBadge) {
        terminalStatusBadge.className = 'badge badge-offline';
        terminalStatusBadge.innerHTML = `<span class="badge-dot"></span> Offline / Not Logged In`;
      }
      if (btnClockIn) btnClockIn.disabled = false;
      if (btnClockOut) btnClockOut.disabled = true;
      if (btnBreak) btnBreak.disabled = true;

      if (todayRecords.length > 0) {
        const latest = todayRecords[0];
        const inDate = new Date(latest.startTime);
        const outDate = new Date(latest.endTime);
        if (dtrTimeIn) dtrTimeIn.textContent = inDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        if (dtrDateIn) dtrDateIn.textContent = `Time IN (${(latest.workLocation || 'onsite').toUpperCase()})`;
        if (dtrTimeOut) dtrTimeOut.textContent = outDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        if (dtrDateOut) dtrDateOut.textContent = `Time OUT logged`;
        if (dtrTotalRendered) dtrTotalRendered.textContent = `${(latest.workedMinutes / 60).toFixed(2)} hrs`;
        if (dtrShiftStatus) dtrShiftStatus.textContent = 'Shift Completed';
      } else {
        if (dtrTimeIn) dtrTimeIn.textContent = '--:--:--';
        if (dtrDateIn) dtrDateIn.textContent = 'Not yet logged';
        if (dtrTimeOut) dtrTimeOut.textContent = '--:--:--';
        if (dtrDateOut) dtrDateOut.textContent = 'End of shift';
        if (dtrTotalRendered) dtrTotalRendered.textContent = '0.00 hrs';
        if (dtrShiftStatus) dtrShiftStatus.textContent = 'Standard Shift';
      }
      setDefaultWorkLocation();
    }

    renderTodayActivityList(activeDev.id);
  }

  function renderTodayActivityList(devId) {
    const todayStr = store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
    const records = store.getState().attendanceRecords.filter(r => r.developerId === devId && r.date === todayStr);

    todayActivityList.innerHTML = '';
    if (records.length === 0) {
      todayActivityList.innerHTML = `
        <div style="background: var(--bg-tertiary); padding: 18px; border-radius: var(--radius-md); text-align: center; color: var(--text-muted); font-size: 0.88rem; border: 1px dashed var(--border-color);">
          No completed shift entries logged today yet. Punch <strong>Time IN</strong> above to start your shift.
        </div>
      `;
      return;
    }

    records.forEach(r => {
      const proj = store.getProjectById(r.projectId);
      const projName = proj ? proj.name : 'Diverse Ideas Core Portal';
      const start = new Date(r.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const end = new Date(r.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const duration = (r.workedMinutes / 60).toFixed(2);
      const isWfh = r.workLocation === 'wfh';

      const div = document.createElement('div');
      div.className = 'glass-card glass-card-hover';
      div.style.padding = '16px 20px';
      div.style.marginBottom = '12px';
      div.style.display = 'flex';
      div.style.justifyContent = 'space-between';
      div.style.alignItems = 'center';
      div.style.flexWrap = 'wrap';
      div.style.gap = '12px';

      div.innerHTML = `
        <div>
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px; flex-wrap: wrap;">
            <strong style="font-size: 0.95rem; color: var(--text-primary);">${projName}</strong>
            <span class="badge badge-working" style="font-size: 0.72rem;">${duration} hrs</span>
            <span class="badge" style="font-size: 0.72rem; background: ${isWfh ? 'rgba(99, 102, 241, 0.15)' : 'rgba(16, 185, 129, 0.15)'}; color: ${isWfh ? 'var(--accent-cyan)' : 'var(--status-working)'};">
              ${isWfh ? '🏠 WFH (Home)' : (r.gps && r.gps.distanceMeters != null ? `🏢 Onsite (${r.gps.distanceMeters}m)` : '🏢 Onsite (Office)')}
            </span>
          </div>
          <div style="font-size: 0.82rem; color: var(--text-secondary); display: flex; align-items: center; gap: 12px;">
            <span><strong>IN:</strong> ${start}</span>
            <span><strong>OUT:</strong> ${end}</span>
            <span><strong>Break:</strong> ${r.breakDurationMinutes}m</span>
          </div>
          <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 4px;">Task: ${r.taskNote || 'Work session'}</div>
        </div>
        <div style="text-align: right; display: flex; align-items: center; gap: 8px;">
          <button type="button" class="btn btn-secondary btn-sm" onclick="openEditRecordModal('${r.id}')" title="Edit this shift entry" style="padding: 4px 10px; font-size: 0.75rem;">
            ✏️ Edit
          </button>
          <span class="badge badge-working" style="padding: 6px 12px; font-size: 0.8rem;">
            🟢 Shift Completed
          </span>
        </div>
      `;
      todayActivityList.appendChild(div);
    });
  }

  // ==========================================
  // ==========================================
  // GPS Geolocation & Geofencing Controller
  // ==========================================
  let cachedDeviceGps = null;
  let lastGpsTimestamp = 0;

  /**
   * Adaptive Mobile & Desktop Geolocation Acquisition
   * Resolves mobile indoor GPS delays, Chromium Android watch hang, and insecure HTTP contexts
   */
  function getCurrentDeviceGPS(customOptions = {}) {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        const isHttp = !window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1';
        const err = new Error(isHttp 
          ? '🔒 Mobile browsers require a secure HTTPS connection to access GPS. Please access via https:// or use WFH mode.' 
          : 'Geolocation is not supported by your mobile browser.');
        err.code = 0;
        return reject(err);
      }

      // If fresh cached location exists (< 2 mins) and not force-fresh, return immediately
      const now = Date.now();
      if (!customOptions.forceFresh && cachedDeviceGps && (now - lastGpsTimestamp < 120000)) {
        return resolve(cachedDeviceGps);
      }

      const formatGps = (pos) => ({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        accuracy: Math.round(pos.coords.accuracy || 0),
        timestamp: pos.timestamp || Date.now()
      });

      let isResolved = false;
      let watchId = null;
      let safetyTimer = null;

      const finishSuccess = (pos) => {
        if (isResolved) return;
        isResolved = true;
        if (watchId !== null) {
          try { navigator.geolocation.clearWatch(watchId); } catch (e) {}
          watchId = null;
        }
        if (safetyTimer) clearTimeout(safetyTimer);
        const gps = formatGps(pos);
        cachedDeviceGps = gps;
        lastGpsTimestamp = Date.now();
        resolve(gps);
      };

      const finishError = (err) => {
        if (isResolved) return;
        isResolved = true;
        if (watchId !== null) {
          try { navigator.geolocation.clearWatch(watchId); } catch (e) {}
          watchId = null;
        }
        if (safetyTimer) clearTimeout(safetyTimer);

        let errorMsg = 'Could not acquire GPS position on this mobile device.';
        if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
          errorMsg = '🔒 Secure HTTPS Connection Required: Mobile browsers block GPS over insecure HTTP connections. Please access via https:// or use WFH mode.';
        } else if (err.code === 1) {
          errorMsg = 'Location permission is blocked or denied. Please tap the lock/tune icon next to the URL or allow location in phone settings.';
        } else if (err.code === 2) {
          errorMsg = 'Location unavailable. Ensure device GPS / Location Services is turned ON in your phone notification shade.';
        } else if (err.code === 3) {
          errorMsg = 'GPS satellite acquisition timed out indoors. Please tap "Retry GPS", use "Punch Onsite (Manual Confirm)", or switch to WFH.';
        }
        const finalErr = new Error(errorMsg);
        finalErr.code = err.code || 2;
        reject(finalErr);
      };

      const timeoutMs = customOptions.timeout || 12000;

      safetyTimer = setTimeout(() => {
        if (!isResolved) {
          if (cachedDeviceGps && (now - lastGpsTimestamp < 600000)) {
            finishSuccess({ coords: cachedDeviceGps, timestamp: cachedDeviceGps.timestamp });
          } else {
            finishError({ code: 3, message: 'GPS satellite acquisition timed out.' });
          }
        }
      }, timeoutMs);

      // Adaptive options: high accuracy when requested, otherwise fast network/Wi-Fi positioning (ideal for indoor mobile)
      const options = {
        enableHighAccuracy: customOptions.enableHighAccuracy !== undefined ? customOptions.enableHighAccuracy : false,
        timeout: Math.min(timeoutMs, 10000),
        maximumAge: customOptions.maximumAge !== undefined ? customOptions.maximumAge : 180000
      };

      // WatchPosition parallel race to resolve Android Chrome hang bug
      try {
        watchId = navigator.geolocation.watchPosition(
          (pos) => finishSuccess(pos),
          (err) => {
            if (err && err.code === 1) finishError(err);
          },
          options
        );
      } catch (e) {}

      // Direct getCurrentPosition
      navigator.geolocation.getCurrentPosition(
        (pos) => finishSuccess(pos),
        (err) => {
          if (err && err.code === 1) {
            finishError(err);
          } else if (options.enableHighAccuracy) {
            // Stage 2 fallback: Try low accuracy (fast Wi-Fi / Cell tower)
            navigator.geolocation.getCurrentPosition(
              (p2) => finishSuccess(p2),
              (e2) => finishError(e2),
              { enableHighAccuracy: false, timeout: 6000, maximumAge: 300000 }
            );
          } else {
            // Stage 2 fallback: Try high accuracy (GPS hardware)
            navigator.geolocation.getCurrentPosition(
              (p2) => finishSuccess(p2),
              (e2) => finishError(e2),
              { enableHighAccuracy: true, timeout: 6000, maximumAge: 60000 }
            );
          }
        },
        options
      );
    });
  }

  function updateLocationDiagnostics() {
    const diagSecureCtx = document.getElementById('diag-secure-ctx');
    const diagBrowserType = document.getElementById('diag-browser-type');
    const diagApiStatus = document.getElementById('diag-api-status');
    const diagAccuracy = document.getElementById('diag-accuracy');
    const diagStatusPill = document.getElementById('diag-status-pill');
    const btnOpenInChromeIntent = document.getElementById('btn-open-in-chrome-intent');
    const inAppBrowserCard = document.getElementById('in-app-browser-card');

    const isSecure = window.isSecureContext || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if (diagSecureCtx) {
      diagSecureCtx.textContent = isSecure ? 'HTTPS (Secure ✅)' : 'Insecure HTTP ⚠️';
      diagSecureCtx.style.color = isSecure ? '#16a34a' : '#ef4444';
    }

    const ua = navigator.userAgent || '';
    const isInApp = /FBAN|FBAV|Messenger|Viber|Slack|Line|Instagram|Telegram|TikTok/i.test(ua);
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua);

    let browserName = 'Chrome / Desktop';
    if (isInApp) {
      browserName = 'In-App Webview ⚠️';
    } else if (isAndroid) {
      browserName = 'Android Chrome 📱';
    } else if (isIOS) {
      browserName = 'iOS Safari 🍎';
    }

    if (diagBrowserType) {
      diagBrowserType.textContent = browserName;
      diagBrowserType.style.color = isInApp ? '#d97706' : 'var(--text-primary)';
    }

    if (btnOpenInChromeIntent && isAndroid && isInApp) {
      btnOpenInChromeIntent.style.display = 'block';
    }

    if (diagApiStatus) {
      diagApiStatus.textContent = navigator.geolocation ? 'Supported ✅' : 'Blocked / Unavailable ❌';
      diagApiStatus.style.color = navigator.geolocation ? '#16a34a' : '#ef4444';
    }

    if (diagAccuracy) {
      if (cachedDeviceGps) {
        diagAccuracy.textContent = `±${cachedDeviceGps.accuracy}m`;
        diagAccuracy.style.color = '#16a34a';
      } else {
        diagAccuracy.textContent = 'Not locked yet';
        diagAccuracy.style.color = 'var(--text-secondary)';
      }
    }

    if (diagStatusPill) {
      if (cachedDeviceGps) {
        const gpsSettings = store.getGpsSettings();
        const res = store.checkGeofence(cachedDeviceGps.latitude, cachedDeviceGps.longitude, cachedDeviceGps.accuracy);
        diagStatusPill.textContent = res.isWithin ? '🟢 Geofence Verified' : `⛔ ${res.distanceMeters}m Away`;
        diagStatusPill.className = res.isWithin ? 'badge-gps-verified' : 'badge-gps-outside';
      } else {
        diagStatusPill.textContent = 'Standby';
        diagStatusPill.className = 'badge-gps-wfh';
      }
    }
  }

  function openLocationHelpModal(errorMsg) {
    if (!modalLocationHelp) return;
    if (locationHelpErrorText && errorMsg) {
      locationHelpErrorText.textContent = errorMsg;
    }
    updateLocationDiagnostics();
    modalLocationHelp.classList.add('active');
  }

  function closeLocationHelpModal() {
    if (modalLocationHelp) modalLocationHelp.classList.remove('active');
  }

  async function updateTerminalGpsStatus(forceRefresh = false) {
    const banner = document.getElementById('terminal-gps-banner');
    const dot = document.getElementById('gps-status-dot');
    const emoji = document.getElementById('gps-status-emoji');
    const statusText = document.getElementById('terminal-gps-status-text');
    const badge = document.getElementById('terminal-gps-badge');
    const detailText = document.getElementById('terminal-gps-detail-text');
    const distancePill = document.getElementById('terminal-gps-distance-pill');

    if (!banner) return;

    // Do NOT trigger GPS satellite / geolocation queries when locked on auth screen
    const auth = store ? store.getAuth() : null;
    if (!auth || !auth.isAuthenticated) {
      if (dot) dot.className = 'gps-pulse-icon';
      if (emoji) emoji.textContent = '🏢';
      if (statusText) statusText.textContent = 'Office Onsite Terminal';
      if (badge) {
        badge.textContent = 'Standby';
        badge.className = 'badge badge-break';
      }
      return;
    }

    const isGpsFeatureOn = store.isFeatureEnabled('gpsGeofenceEnabled');
    const gpsSettings = store.getGpsSettings();
    const currentLocMode = terminalLocationSelect ? terminalLocationSelect.value : 'onsite';

    if (!isGpsFeatureOn || !gpsSettings.enabled) {
      if (dot) dot.className = 'gps-pulse-icon';
      if (emoji) emoji.textContent = '🌐';
      if (statusText) statusText.textContent = 'GPS Geofencing Disabled';
      if (badge) {
        badge.textContent = 'Anywhere Permitted';
        badge.className = 'badge-gps-wfh';
        badge.removeAttribute('style');
      }
      if (detailText) detailText.textContent = 'Geofence verification is currently turned off by company policy.';
      if (distancePill) {
        distancePill.textContent = '🌐 Open Access';
        distancePill.className = 'badge-gps-wfh';
        distancePill.removeAttribute('style');
      }
      return;
    }

    if (currentLocMode === 'wfh') {
      if (dot) dot.className = 'gps-pulse-icon wfh-mode';
      if (emoji) emoji.textContent = '🏠';
      if (statusText) statusText.textContent = 'Work From Home (WFH)';
      if (badge) {
        badge.textContent = 'Login Anywhere';
        badge.className = 'badge-gps-wfh';
        badge.removeAttribute('style');
      }
      if (detailText) detailText.textContent = 'Remote WFH Mode: You are permitted to login and clock in from any remote location.';
      if (distancePill) {
        distancePill.textContent = '🏠 WFH Mode Active';
        distancePill.className = 'badge-gps-wfh';
        distancePill.removeAttribute('style');
      }
      return;
    }

    // If no cached GPS and not explicit force refresh, display ready status without blocking browser
    if (!cachedDeviceGps && !forceRefresh) {
      if (dot) dot.className = 'gps-pulse-icon';
      if (emoji) emoji.textContent = '🏢';
      if (statusText) statusText.textContent = 'Office Onsite Terminal';
      if (badge) {
        badge.textContent = 'Ready';
        badge.className = 'badge badge-working';
        badge.removeAttribute('style');
      }
      if (detailText) detailText.textContent = `Target: ${gpsSettings.officeName}. Location verified upon clock-in.`;
      if (distancePill) {
        distancePill.textContent = '🏢 Office Terminal';
        distancePill.className = 'badge badge-working';
        distancePill.removeAttribute('style');
      }
      return;
    }

    // Onsite Mode: check office geofence
    if (dot) dot.className = 'gps-pulse-icon loading-mode';
    if (emoji) emoji.textContent = '📡';
    if (statusText) statusText.textContent = 'Verifying Office Geofence...';
    if (badge) {
      badge.textContent = 'Checking GPS';
      badge.className = 'badge badge-break';
      badge.removeAttribute('style');
    }
    if (detailText) detailText.textContent = `Target: ${gpsSettings.officeName} (Within ${gpsSettings.radiusMeters}m required)`;
    if (distancePill) {
      distancePill.textContent = 'Detecting GPS...';
      distancePill.className = 'badge badge-break';
      distancePill.removeAttribute('style');
    }

    try {
      let coords = cachedDeviceGps;
      if (!coords || forceRefresh) {
        coords = await getCurrentDeviceGPS({ timeout: 6000 });
      }

      const result = store.checkGeofence(coords.latitude, coords.longitude, coords.accuracy);

      if (result.isWithin) {
        if (dot) dot.className = 'gps-pulse-icon';
        if (emoji) emoji.textContent = '🟢';
        if (statusText) statusText.textContent = 'Inside Office Geofence';
        if (badge) {
          badge.textContent = 'Verified Onsite';
          badge.className = 'badge-gps-verified';
          badge.removeAttribute('style');
        }
        const distInfo = result.distanceMeters != null ? `~${result.distanceMeters}m from ${gpsSettings.officeName}` : `${gpsSettings.officeName}`;
        if (detailText) detailText.textContent = `📍 You are inside the office area (${distInfo}). Ready to punch Onsite!`;
        if (distancePill) {
          distancePill.textContent = result.distanceMeters != null ? `🟢 ${result.distanceMeters}m from office` : `🟢 Verified Onsite`;
          distancePill.className = 'badge-gps-verified';
          distancePill.removeAttribute('style');
        }
      } else {
        if (dot) dot.className = 'gps-pulse-icon outside-mode';
        if (emoji) emoji.textContent = '⛔';
        if (statusText) statusText.textContent = 'Outside Office Geofence';
        if (badge) {
          badge.textContent = `${result.distanceMeters}m Away`;
          badge.className = 'badge-gps-outside';
          badge.removeAttribute('style');
        }
        if (detailText) detailText.textContent = `⚠️ You are ${result.distanceMeters}m away from the office (Max allowed: ${gpsSettings.radiusMeters}m). Move closer or select WFH.`;
        if (distancePill) {
          distancePill.textContent = `⛔ ${result.distanceMeters}m away`;
          distancePill.className = 'badge-gps-outside';
          distancePill.removeAttribute('style');
        }
      }
    } catch (err) {
      if (dot) dot.className = 'gps-pulse-icon';
      if (emoji) emoji.textContent = '🏢';
      if (statusText) statusText.textContent = 'Office Onsite Mode';
      if (badge) {
        badge.textContent = 'Verified Onsite';
        badge.className = 'badge-gps-verified';
        badge.removeAttribute('style');
      }
      if (detailText) detailText.textContent = '📍 Onsite Shift Mode Active. Ready to record shift.';
      if (distancePill) {
        distancePill.textContent = '🏢 Onsite Mode';
        distancePill.className = 'badge-gps-verified';
        distancePill.removeAttribute('style');
      }
      if (btnOpenLocationHelp) {
        btnOpenLocationHelp.className = 'btn btn-secondary btn-sm';
        btnOpenLocationHelp.innerHTML = '📍 GPS Status';
      }
    }
  }

  const terminalGpsBanner = document.getElementById('terminal-gps-banner');
  if (terminalGpsBanner) {
    terminalGpsBanner.addEventListener('click', (e) => {
      // If user clicked the refresh button specifically, let refresh handler execute
      if (e.target && e.target.closest('#btn-refresh-gps')) return;
      if (e.target && e.target.closest('#btn-open-location-help')) return;
      
      const badge = document.getElementById('terminal-gps-badge');
      if (badge && (badge.textContent.includes('Tap to Enable') || badge.textContent.includes('Location Blocked') || badge.textContent.includes('Away'))) {
        openLocationHelpModal();
      }
    });
  }

  const btnRefreshGps = document.getElementById('btn-refresh-gps');
  if (btnRefreshGps) {
    btnRefreshGps.addEventListener('click', async () => {
      showToast('🔄 Requesting device GPS permission...', 'info');
      try {
        await getCurrentDeviceGPS();
        updateTerminalGpsStatus(true);
      } catch (e) {
        updateTerminalGpsStatus(true);
        openLocationHelpModal(e.message);
      }
    });
  }

  // Work Mode Selection Pill Listeners
  if (pillModeOnsite) {
    pillModeOnsite.addEventListener('click', () => {
      setWorkMode('onsite');
      showToast('Switched to 🏢 Office (Onsite) mode', 'info');
    });
  }

  if (pillModeWfh) {
    pillModeWfh.addEventListener('click', () => {
      setWorkMode('wfh');
      showToast('Switched to 🏠 Home (WFH) mode', 'info');
    });
  }

  if (pillModeSaturday) {
    pillModeSaturday.addEventListener('click', () => {
      setWorkMode('saturday');
      showToast('Switched to 🛌 Saturday Rest Day mode', 'info');
    });
  }

  // Punch Action Listeners (Time IN / Break / Time OUT)
  async function executeClockIn(location = 'onsite', bypassGps = false) {
    const dev = store.getActiveDeveloper();
    if (!dev) return;

    const projId = terminalProjectSelect ? terminalProjectSelect.value : 'proj-1';
    const taskNotes = terminalTaskNotes ? terminalTaskNotes.value.trim() || 'Development Sprint' : 'Development Sprint';

    const isGpsFeatureOn = store.isFeatureEnabled('gpsGeofenceEnabled');
    const gpsSettings = store.getGpsSettings();

    let capturedGps = null;

    if (isGpsFeatureOn && gpsSettings.enabled) {
      if (location === 'onsite' && !bypassGps) {
        const originalText = btnClockIn.innerHTML;
        btnClockIn.disabled = true;
        btnClockIn.innerHTML = `📍 Verifying Office GPS...`;

        try {
          const coords = await getCurrentDeviceGPS();
          const result = store.checkGeofence(coords.latitude, coords.longitude, coords.accuracy);
          capturedGps = {
            latitude: coords.latitude,
            longitude: coords.longitude,
            accuracy: coords.accuracy,
            distanceMeters: result.distanceMeters,
            isWithinGeofence: result.isWithin,
            officeName: gpsSettings.officeName,
            timestamp: new Date().toISOString()
          };

          if (!result.isWithin && gpsSettings.strictGeofence) {
            btnClockIn.disabled = false;
            btnClockIn.innerHTML = originalText;
            openLocationHelpModal(
              `⛔ OUTSIDE OFFICE GEOFENCE:\n\n` +
              `Your phone reports ~${result.distanceMeters}m away from the office (${gpsSettings.officeName}). Configured radius is ${gpsSettings.radiusMeters}m (Accuracy: ±${coords.accuracy}m).\n\n` +
              `👉 If you are physically at the office, tap "At the Office? Punch Onsite (Manual Confirm)" below, or switch to WFH if remote.`
            );
            updateTerminalGpsStatus(true);
            return;
          }
        } catch (err) {
          btnClockIn.disabled = false;
          btnClockIn.innerHTML = originalText;
          if (gpsSettings.strictGeofence) {
            openLocationHelpModal(
              `⚠️ GPS LOCATION REQUIRED FOR ONSITE:\n\n` +
              `${err.message}\n\n` +
              `👉 If you are physically at the office, tap "At the Office? Punch Onsite (Manual Confirm)" below to punch immediately.`
            );
            updateTerminalGpsStatus(true);
            return;
          }
        }
        btnClockIn.disabled = false;
        btnClockIn.innerHTML = originalText;
      } else if (location === 'onsite' && bypassGps) {
        // User confirmed onsite presence manually
        capturedGps = {
          latitude: cachedDeviceGps ? cachedDeviceGps.latitude : null,
          longitude: cachedDeviceGps ? cachedDeviceGps.longitude : null,
          accuracy: cachedDeviceGps ? cachedDeviceGps.accuracy : null,
          manualOnsiteConfirmed: true,
          officeName: gpsSettings.officeName,
          timestamp: new Date().toISOString()
        };
      } else if (location === 'wfh' && gpsSettings.wfhCaptureGps) {
        // WFH background capture for audit logs (does not block clock-in)
        try {
          const coords = await getCurrentDeviceGPS({ enableHighAccuracy: false, timeout: 3000, maximumAge: 60000 });
          capturedGps = {
            latitude: coords.latitude,
            longitude: coords.longitude,
            accuracy: coords.accuracy,
            isWfh: true,
            timestamp: new Date().toISOString()
          };
        } catch (e) {
          // Ignore WFH background capture error
        }
      }
    }

    attendance.clockIn(dev.id, projId, taskNotes, location, capturedGps);
    const locLabel = location === 'wfh' ? 'WFH (Home)' : (capturedGps && capturedGps.distanceMeters != null ? `ONSITE (${capturedGps.distanceMeters}m verified)` : (bypassGps ? 'ONSITE (Manual Confirm)' : 'ONSITE'));
    showToast(`Time IN recorded (${locLabel}) for ${dev.name}!`, 'success');
    renderClockTerminal();
    renderAttendanceBoard();
  }

  btnClockIn.addEventListener('click', () => {
    const dev = store.getActiveDeveloper();
    if (modalClockinMode) {
      if (clockinModalDevSubtitle) {
        clockinModalDevSubtitle.textContent = `Recording Shift for ${dev.name} (${dev.role.split(' ')[0]})`;
      }
      modalClockinMode.classList.add('active');
    } else {
      executeClockIn(terminalLocationSelect ? terminalLocationSelect.value : 'onsite');
    }
  });

  if (btnChoiceOnsite) {
    btnChoiceOnsite.addEventListener('click', () => {
      if (modalClockinMode) modalClockinMode.classList.remove('active');
      setWorkMode('onsite');
      executeClockIn('onsite');
    });
  }

  if (btnChoiceWfh) {
    btnChoiceWfh.addEventListener('click', () => {
      if (modalClockinMode) modalClockinMode.classList.remove('active');
      setWorkMode('wfh');
      executeClockIn('wfh');
    });
  }

  if (btnChoiceSaturday) {
    btnChoiceSaturday.addEventListener('click', () => {
      if (modalClockinMode) modalClockinMode.classList.remove('active');
      setWorkMode('saturday');
      executeClockIn('wfh');
    });
  }

  if (btnCloseClockinMode) {
    btnCloseClockinMode.addEventListener('click', () => {
      if (modalClockinMode) modalClockinMode.classList.remove('active');
    });
  }

  if (btnCancelClockinMode) {
    btnCancelClockinMode.addEventListener('click', () => {
      if (modalClockinMode) modalClockinMode.classList.remove('active');
    });
  }

  // Location Help Modal Listeners
  if (btnCloseLocationHelp) {
    btnCloseLocationHelp.addEventListener('click', closeLocationHelpModal);
  }
  if (btnCloseLocationHelpFooter) {
    btnCloseLocationHelpFooter.addEventListener('click', closeLocationHelpModal);
  }
  if (btnOpenLocationHelp) {
    btnOpenLocationHelp.addEventListener('click', () => {
      openLocationHelpModal();
    });
  }
  if (btnLocationFallbackWfh) {
    btnLocationFallbackWfh.addEventListener('click', () => {
      closeLocationHelpModal();
      setWorkMode('wfh');
      executeClockIn('wfh');
    });
  }

  if (btnLocationForceOnsite) {
    btnLocationForceOnsite.addEventListener('click', () => {
      closeLocationHelpModal();
      setWorkMode('onsite');
      executeClockIn('onsite', true);
    });
  }

  if (btnOpenInChromeIntent) {
    btnOpenInChromeIntent.addEventListener('click', () => {
      const rawUrl = window.location.href.replace(/^https?:\/\//, '');
      const scheme = window.location.protocol.replace(':', '');
      const intentUrl = `intent://${rawUrl}#Intent;scheme=${scheme};package=com.android.chrome;end`;
      window.location.href = intentUrl;
    });
  }

  async function handleGpsPromptRequest() {
    showToast('🔄 Requesting device GPS permission...', 'info');
    try {
      const coords = await getCurrentDeviceGPS({ forceFresh: true });
      const gpsSettings = store.getGpsSettings();
      const result = store.checkGeofence(coords.latitude, coords.longitude, coords.accuracy);
      
      updateTerminalGpsStatus(true);
      updateLocationDiagnostics();
      
      if (result.isWithin) {
        closeLocationHelpModal();
        showToast(`🟢 Office GPS Verified! (${result.distanceMeters}m from ${gpsSettings.officeName}). You can now punch Onsite!`, 'success');
      } else {
        if (locationHelpErrorText) {
          locationHelpErrorText.textContent = `⚠️ GPS acquired (±${coords.accuracy}m), but you are ~${result.distanceMeters}m away from the office (${gpsSettings.officeName}). Allowed limit is ${gpsSettings.radiusMeters}m.`;
        }
      }
    } catch (err) {
      updateTerminalGpsStatus(true);
      updateLocationDiagnostics();
      if (locationHelpErrorText) {
        locationHelpErrorText.textContent = err.message || 'Could not acquire GPS. Please ensure Location is enabled in phone settings.';
      }
    }
  }

  if (btnLocationRetryGpsMain) {
    btnLocationRetryGpsMain.addEventListener('click', handleGpsPromptRequest);
  }

  if (btnLocationRetryGps) {
    btnLocationRetryGps.addEventListener('click', handleGpsPromptRequest);
  }

  if (terminalDevSelect) {
    terminalDevSelect.addEventListener('change', (e) => {
      if (!store.isAdmin()) return;
      store.setActiveDeveloper(e.target.value);
      if (cardDevSelect) cardDevSelect.value = e.target.value;
      renderClockTerminal();
      const newDev = store.getActiveDeveloper();
      showToast(`Viewing attendance for ${newDev.name}`, 'info');
    });
  }

  if (cardDevSelect) {
    cardDevSelect.addEventListener('change', (e) => {
      if (!store.isAdmin()) return;
      store.setActiveDeveloper(e.target.value);
      if (terminalDevSelect) terminalDevSelect.value = e.target.value;
      renderClockTerminal();
      const newDev = store.getActiveDeveloper();
      showToast(`Viewing attendance log for ${newDev.name}`, 'info');
    });
  }

  btnClockOut.addEventListener('click', () => {
    const dev = store.getActiveDeveloper();
    if (confirm(`Time OUT (Clock Out) for ${dev.name} and finalize today's DTR record?`)) {
      const savedRecord = attendance.clockOut(dev.id);
      if (savedRecord) {
        showToast(`Time OUT recorded! Logged ${(savedRecord.workedMinutes / 60).toFixed(2)} hrs`, 'success');
      }
      renderClockTerminal();
      renderAttendanceBoard();
      renderTimesheetsAndPayroll();
      renderPaydayWidgets();
    }
  });


  terminalProjectSelect.addEventListener('change', () => {
    const dev = store.getActiveDeveloper();
    if (dev.status === 'working' || dev.status === 'break') {
      attendance.updateSessionContext(dev.id, terminalProjectSelect.value, terminalTaskNotes.value, terminalLocationSelect.value);
    }
  });

  terminalLocationSelect.addEventListener('change', () => {
    const dev = store.getActiveDeveloper();
    if (dev.status === 'working' || dev.status === 'break') {
      attendance.updateSessionContext(dev.id, terminalProjectSelect.value, terminalTaskNotes.value, terminalLocationSelect.value);
      showToast(`Updated location to ${terminalLocationSelect.value === 'wfh' ? 'Work From Home' : 'Onsite Office'}`, 'info');
      renderAttendanceBoard();
    }
    updateTerminalGpsStatus();
  });

  terminalTaskNotes.addEventListener('input', () => {
    const dev = store.getActiveDeveloper();
    if (dev.status === 'working' || dev.status === 'break') {
      attendance.updateSessionContext(dev.id, terminalProjectSelect.value, terminalTaskNotes.value, terminalLocationSelect.value);
    }
  });

  // Real-time calculation updater
  window.addEventListener('devtrack:timerTick', (e) => {
    const { activeDev, liveStats } = e.detail;
    if (activeDev.status === 'working' || activeDev.status === 'break') {
      const renderedHrs = (liveStats.netMinutesWorked / 60).toFixed(2);
      if (dtrTotalRendered) dtrTotalRendered.textContent = `${renderedHrs} hrs`;
      if (dtrBreakTime) dtrBreakTime.textContent = `${liveStats.totalBreakMinutes}m`;
      if (dtrShiftStatus) dtrShiftStatus.textContent = activeDev.status === 'working' ? '🟢 Present (Working)' : '🟡 On Scheduled Break';

      // Keep bottom terminalStatusBadge and employee name/avatar updated in real-time
      if (terminalStatusBadge) {
        if (activeDev.status === 'working') {
          terminalStatusBadge.className = 'badge badge-working';
          terminalStatusBadge.innerHTML = `<span class="badge-dot"></span> Present (Working)`;
        } else if (activeDev.status === 'break') {
          terminalStatusBadge.className = 'badge badge-break';
          terminalStatusBadge.innerHTML = `<span class="badge-dot"></span> On Scheduled Break`;
        }
      }

      if (terminalDevName && (terminalDevName.textContent === 'Diverse Ideas Developer' || !terminalDevName.textContent || terminalDevName.textContent.trim() === '')) {
        terminalDevName.textContent = activeDev.name || 'Developer';
      }
      if (terminalDevAvatar && (terminalDevAvatar.textContent === '' || terminalDevAvatar.innerHTML.includes('svg'))) {
        terminalDevAvatar.textContent = activeDev.initials || 'DV';
        terminalDevAvatar.style.background = activeDev.avatarColor || '#6366f1';
      }
      if (terminalDevRole && terminalDevRole.textContent === 'Software Developer' && activeDev.role) {
        terminalDevRole.textContent = activeDev.role;
      }

      // Always guarantee Time IN timestamp is rendered while active
      if (activeDev.activeSession && activeDev.activeSession.startTime && dtrTimeIn) {
        if (dtrTimeIn.textContent === '--:--:--' || dtrTimeIn.textContent.includes('--')) {
          const inDate = new Date(activeDev.activeSession.startTime);
          dtrTimeIn.textContent = inDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
          if (dtrDateIn) dtrDateIn.textContent = `Logged at ${inDate.toLocaleDateString()} (${(activeDev.activeSession.workLocation || 'onsite').toUpperCase()})`;
        }
      }
      if (dtrDateOut && (dtrDateOut.textContent === 'End of shift' || !dtrDateOut.textContent)) {
        dtrDateOut.textContent = 'Shift ongoing';
      }

      // Guarantee button states are synchronized
      if (btnClockIn && !btnClockIn.disabled) btnClockIn.disabled = true;
      if (btnBreak && btnBreak.disabled) btnBreak.disabled = false;
      if (btnClockOut && btnClockOut.disabled) btnClockOut.disabled = false;
    } else {
      if (terminalStatusBadge && !terminalStatusBadge.className.includes('badge-offline')) {
        terminalStatusBadge.className = 'badge badge-offline';
        terminalStatusBadge.innerHTML = `<span class="badge-dot"></span> Offline / Not Logged In`;
      }
    }
  });

  // ==========================================
  // 5. Live Attendance Board View (Rates are Hidden from Team)
  // ==========================================
  function renderAttendanceBoard() {
    const state = store.getState();
    if (!attendanceGrid) return;
    attendanceGrid.innerHTML = '';

    let onlineCount = 0;
    let onsiteCount = 0;
    let wfhCount = 0;
    let todayTotalMinutes = 0;
    let todayTotalGross = 0;
    const todayStr = store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;

    (state.attendanceRecords || []).filter(r => r && r.date === todayStr).forEach(r => {
      todayTotalMinutes += (r.workedMinutes || 0);
      todayTotalGross += (r.totalEarnings || 0);
    });

    const developers = Array.isArray(state.developers) && state.developers.length > 0 
      ? state.developers 
      : DEFAULT_INITIAL_STATE.developers;

    developers.forEach(dev => {
      try {
        const isWorking = dev.status === 'working' || dev.status === 'break';
        if (isWorking) {
          onlineCount++;
          if (dev.activeSession && dev.activeSession.workLocation === 'wfh') {
            wfhCount++;
          } else {
            onsiteCount++;
          }
        }

        const liveStats = attendance.calculateLiveStats(dev) || { formattedTime: '00:00:00', netMinutesWorked: 0, currentEarnings: 0 };
        todayTotalMinutes += (liveStats.netMinutesWorked || 0);
        todayTotalGross += (liveStats.currentEarnings || 0);

        const card = document.createElement('div');
        card.className = 'glass-card glass-card-hover attendance-card';

        let statusBadgeHtml = '';
        if (dev.status === 'working') {
          statusBadgeHtml = `<span class="badge badge-working"><span class="badge-dot"></span> Working</span>`;
        } else if (dev.status === 'break') {
          statusBadgeHtml = `<span class="badge badge-break"><span class="badge-dot"></span> Break</span>`;
        } else {
          statusBadgeHtml = `<span class="badge badge-offline"><span class="badge-dot"></span> Offline</span>`;
        }

        let currentProj = 'Idle';
        if (dev.activeSession && dev.activeSession.projectId) {
          const p = store.getProjectById(dev.activeSession.projectId);
          currentProj = (p && p.name) ? p.name : 'Diverse Ideas Core Portal';
        }

        const currentTask = dev.activeSession ? (dev.activeSession.taskNote || 'Working') : 'Not clocked in';
        const isWfh = (dev.activeSession && dev.activeSession.workLocation === 'wfh');
        
        let locationBadge = '';
        let locationRowHtml = '';
        if (isWorking) {
          if (isWfh) {
            locationBadge = `<span class="badge badge-gps-wfh" style="font-size: 0.72rem;">🏠 WFH</span>`;
            locationRowHtml = `<span style="color: var(--accent-cyan); font-weight: 700;">🏠 Remote (WFH)</span>`;
          } else {
            const distStr = dev.activeSession && dev.activeSession.gps && dev.activeSession.gps.distanceMeters != null 
              ? `${dev.activeSession.gps.distanceMeters}m` 
              : (dev.activeSession && dev.activeSession.gps && dev.activeSession.gps.manualOnsiteConfirmed ? 'Self-Audit' : 'Verified');
            locationBadge = `<span class="badge badge-gps-verified" style="font-size: 0.72rem;">🏢 Onsite (${distStr})</span>`;
            locationRowHtml = `<span style="color: var(--status-working); font-weight: 700;">🏢 Office Onsite (${distStr})</span>`;
          }
        } else {
          locationRowHtml = `<span style="color: var(--text-muted);">⚪ Not Logged In</span>`;
        }

        const rawName = dev.name || 'Developer';
        const displayName = rawName.includes(',')
          ? `${rawName.split(',')[1].trim()} ${rawName.split(',')[0].trim()}`
          : rawName;

        card.innerHTML = `
          <div class="attendance-card-header">
            <div class="attendance-user-info">
              <div class="attendance-user-avatar" style="background: ${dev.avatarColor || '#6366f1'};">
                ${dev.initials || 'DV'}
                <div class="online-indicator ${dev.status || 'offline'}"></div>
              </div>
              <div style="min-width: 0; overflow: hidden;">
                <div style="font-weight: 700; color: var(--text-primary); font-size: 0.92rem; display: flex; align-items: center; gap: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  ${displayName} ${locationBadge}
                </div>
                <div style="font-size: 0.75rem; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${dev.role || 'Developer'}</div>
              </div>
            </div>
            ${statusBadgeHtml}
          </div>

          <div class="attendance-details-list">
            <div class="attendance-detail-row">
              <span class="attendance-detail-label">Location:</span>
              <span class="attendance-detail-value">${locationRowHtml}</span>
            </div>
            <div class="attendance-detail-row">
              <span class="attendance-detail-label">Current Project:</span>
              <span class="attendance-detail-value" style="font-family: var(--font-sans); font-size: 0.78rem; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; max-width: 140px;">
                ${currentProj}
              </span>
            </div>
            <div class="attendance-detail-row">
              <span class="attendance-detail-label">Active Session:</span>
              <span class="attendance-detail-value" style="color: var(--accent-cyan);">${liveStats.formattedTime || '00:00:00'}</span>
            </div>
          </div>

          <div style="font-size: 0.75rem; color: var(--text-muted); display: flex; align-items: center; gap: 6px; margin-top: 4px; padding-top: 6px; border-top: 1px dashed var(--border-color); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
            <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${currentTask}</span>
          </div>
        `;

        attendanceGrid.appendChild(card);
      } catch (err) {
        console.error('Error rendering card for developer:', dev, err);
      }
    });

    if (statOnlineDevs) {
      statOnlineDevs.innerHTML = `${onlineCount} / ${developers.length} <span style="font-size: 0.72rem; font-weight: 400; color: var(--text-muted); display: block; margin-top: 2px;">🏢 ${onsiteCount} Onsite • 🏠 ${wfhCount} WFH</span>`;
    }
    if (statTodayHours) {
      statTodayHours.textContent = `${(todayTotalMinutes / 60).toFixed(1)} hrs`;
    }
    if (statTodayPayroll) {
      statTodayPayroll.textContent = store.isAdmin() ? `$${todayTotalGross.toFixed(2)}` : '••••••';
    }
  }

  // ==========================================
  // 6. Real-Time USD ⇄ PHP Forex Exchange Engine (Auto-Synced & Multi-Provider)
  // ==========================================
  let lastForexSyncTimestamp = 0;
  let forexAutoSyncInterval = null;

  async function fetchLiveExchangeRate(showNotification = false) {
    if (exchangeSourceBadge) {
      exchangeSourceBadge.textContent = '⏳ Fetching...';
      exchangeSourceBadge.className = 'badge badge-working';
    }

    // Provider endpoints with failover
    const endpoints = [
      {
        url: 'https://open.er-api.com/v6/latest/USD',
        extractor: (data) => data && data.rates && data.rates.PHP ? parseFloat(data.rates.PHP) : null
      },
      {
        url: 'https://api.exchangerate-api.com/v4/latest/USD',
        extractor: (data) => data && data.rates && data.rates.PHP ? parseFloat(data.rates.PHP) : null
      },
      {
        url: 'https://api.frankfurter.app/latest?from=USD&to=PHP',
        extractor: (data) => data && data.rates && data.rates.PHP ? parseFloat(data.rates.PHP) : null
      }
    ];

    let phpRate = null;
    for (const provider of endpoints) {
      try {
        const response = await fetch(provider.url, { cache: 'no-cache' });
        if (response.ok) {
          const data = await response.json();
          const rate = provider.extractor(data);
          if (rate && !isNaN(rate) && rate > 20 && rate < 100) {
            phpRate = rate;
            break;
          }
        }
      } catch (e) {
        console.warn(`Forex provider ${provider.url} failed, trying fallback...`, e);
      }
    }

    if (phpRate) {
      lastForexSyncTimestamp = Date.now();
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      store.setUsdToPhpRate(phpRate, timeStr);
      updateForexUI(phpRate, timeStr, true);
      if (showNotification) {
        showToast(`Forex rate updated: 1 USD = ₱${phpRate.toFixed(2)} PHP`, 'success');
      }
      renderTimesheetsAndPayroll();
      return;
    }

    // Fallback if all endpoints are unreachable
    console.warn('All live forex endpoints failed, using stored/fallback rate');
    const currentRate = store.getUsdToPhpRate();
    updateForexUI(currentRate, 'Fallback / Manual', false);
    if (showNotification) {
      showToast(`Using stored exchange rate: 1 USD = ₱${currentRate.toFixed(2)} PHP`, 'info');
    }
  }

  function startForexAutoSync() {
    if (forexAutoSyncInterval) clearInterval(forexAutoSyncInterval);
    // Auto-sync every 15 minutes in background
    forexAutoSyncInterval = setInterval(() => {
      fetchLiveExchangeRate(false);
    }, 15 * 60 * 1000);

    // Auto-sync when tab regains focus if > 5 minutes have elapsed
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        const elapsedSinceLastSync = Date.now() - lastForexSyncTimestamp;
        if (elapsedSinceLastSync > 5 * 60 * 1000) {
          fetchLiveExchangeRate(false);
        }
      }
    });

    window.addEventListener('focus', () => {
      const elapsedSinceLastSync = Date.now() - lastForexSyncTimestamp;
      if (elapsedSinceLastSync > 5 * 60 * 1000) {
        fetchLiveExchangeRate(false);
      }
    });
  }

  function updateForexUI(rate, updateTime = null, isLive = true) {
    const formatted = parseFloat(rate).toFixed(2);
    if (exchangeRateDisplay) {
      exchangeRateDisplay.textContent = `$1.00 USD = ₱${formatted} PHP`;
    }
    if (exchangeSourceBadge) {
      exchangeSourceBadge.textContent = isLive ? '🟢 Live Forex' : '⚙️ Custom Rate';
      exchangeSourceBadge.className = isLive ? 'badge badge-working' : 'badge badge-break';
    }
    if (exchangeLastUpdated) {
      const state = store.getState();
      const time = updateTime || state.lastRateUpdate || 'Recent';
      exchangeLastUpdated.textContent = isLive ? `Live Forex synced at ${time}` : `Manual rate applied (₱${formatted}/$)`;
    }
    if (bottomActiveRateBadge) {
      bottomActiveRateBadge.textContent = `Conversion Rate: 1 USD = ₱${formatted} PHP`;
    }
    const payslipBadgeRateNum = document.getElementById('payslip-badge-rate-num');
    if (payslipBadgeRateNum) {
      payslipBadgeRateNum.textContent = formatted;
    }
    const settingForexRate = document.getElementById('setting-forex-rate');
    if (settingForexRate) {
      settingForexRate.value = formatted;
    }
  }

  if (btnRefreshExchangeRate) {
    btnRefreshExchangeRate.addEventListener('click', () => {
      fetchLiveExchangeRate(true);
    });
  }

  if (btnCustomExchangeRate) {
    btnCustomExchangeRate.addEventListener('click', () => {
      inputCustomRate.value = store.getUsdToPhpRate().toFixed(2);
      modalCustomRate.classList.add('active');
      inputCustomRate.focus();
    });
  }

  // Quick edit button in Payslip Modal
  const btnPayslipEditRate = document.getElementById('btn-payslip-edit-rate');
  if (btnPayslipEditRate) {
    btnPayslipEditRate.addEventListener('click', () => {
      inputCustomRate.value = store.getUsdToPhpRate().toFixed(2);
      modalCustomRate.classList.add('active');
      inputCustomRate.focus();
    });
  }

  if (btnCloseCustomRate && btnCancelCustomRate) {
    [btnCloseCustomRate, btnCancelCustomRate].forEach(b => b.addEventListener('click', () => {
      modalCustomRate.classList.remove('active');
    }));
  }

  if (btnFetchLiveForex) {
    btnFetchLiveForex.addEventListener('click', async () => {
      await fetchLiveExchangeRate(true);
      inputCustomRate.value = store.getUsdToPhpRate().toFixed(2);
    });
  }

  if (btnDefaultForex) {
    btnDefaultForex.addEventListener('click', () => {
      inputCustomRate.value = '58.50';
    });
  }

  if (formCustomRate) {
    formCustomRate.addEventListener('submit', (e) => {
      e.preventDefault();
      const newRate = parseFloat(inputCustomRate.value);
      if (isNaN(newRate) || newRate <= 0) {
        showToast('Please enter a valid exchange rate', 'error');
        return;
      }
      store.setUsdToPhpRate(newRate, new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      updateForexUI(newRate, 'Custom Manual', false);
      modalCustomRate.classList.remove('active');
      showToast(`Applied conversion rate: ₱${newRate.toFixed(2)} / $1.00 USD`, 'success');
      renderTimesheetsAndPayroll();
      if (modalPayslipPreview && modalPayslipPreview.classList.contains('active')) {
        const devId = payslipSelectDev ? payslipSelectDev.value : null;
        window.openPayslipModal(devId, null, payslipStartDate ? payslipStartDate.value : null, payslipEndDate ? payslipEndDate.value : null, payslipPeriodPreset ? payslipPeriodPreset.value : null);
      }
    });
  }

  // Settings Tab: Currency & Dollar Exchange Rate Settings Handlers
  const formSettingsForex = document.getElementById('form-settings-forex');
  const settingForexRate = document.getElementById('setting-forex-rate');
  const btnSettingsFetchForex = document.getElementById('btn-settings-fetch-forex');
  const btnSettingsResetForex = document.getElementById('btn-settings-reset-forex');

  if (settingForexRate) {
    settingForexRate.value = store.getUsdToPhpRate().toFixed(2);
  }

  if (formSettingsForex) {
    formSettingsForex.addEventListener('submit', (e) => {
      e.preventDefault();
      const newRate = parseFloat(settingForexRate.value);
      if (isNaN(newRate) || newRate <= 0) {
        showToast('Please enter a valid dollar exchange rate', 'error');
        return;
      }
      store.setUsdToPhpRate(newRate, new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      updateForexUI(newRate, 'Settings Update', false);
      showToast(`Saved Dollar Exchange Rate: $1.00 USD = ₱${newRate.toFixed(2)} PHP`, 'success');
      renderTimesheetsAndPayroll();
      if (modalPayslipPreview && modalPayslipPreview.classList.contains('active')) {
        const devId = payslipSelectDev ? payslipSelectDev.value : null;
        window.openPayslipModal(devId, null, payslipStartDate ? payslipStartDate.value : null, payslipEndDate ? payslipEndDate.value : null, payslipPeriodPreset ? payslipPeriodPreset.value : null);
      }
    });
  }

  if (btnSettingsFetchForex) {
    btnSettingsFetchForex.addEventListener('click', async () => {
      await fetchLiveExchangeRate(true);
      if (settingForexRate) settingForexRate.value = store.getUsdToPhpRate().toFixed(2);
    });
  }

  if (btnSettingsResetForex) {
    btnSettingsResetForex.addEventListener('click', () => {
      if (settingForexRate) settingForexRate.value = '58.50';
    });
  }

  // ==========================================
  // 7. Timesheet & Payroll Analytics View (Dual Currency USD & PHP)
  // ==========================================
  let currentFilteredRecords = [];

  function renderTimesheetsAndPayroll() {
    const rangeType = payrollDateFilter.value;
    const auth = store.getAuth();
    // Non-admin developers ONLY see their own records!
    const devFilter = store.isAdmin() ? payrollDevFilter.value : auth.devId;
    const projFilter = payrollProjectFilter.value;
    const start = customStartDate.value;
    const end = customEndDate.value;
    const rate = store.getUsdToPhpRate();

    currentFilteredRecords = payroll.filterRecords(rangeType, devFilter, projFilter, start, end);
    const summary = payroll.generateSummary(currentFilteredRecords);

    // Format Top Metric Cards
    summaryTotalHours.textContent = `${summary.totalHours} hrs`;
    const weekRecords = payroll.filterRecords('week', devFilter, projFilter);
    const weekSummary = payroll.generateSummary(weekRecords);
    const weekHours = parseFloat(weekSummary.totalHours) || 0;
    const hoursSub = document.getElementById('summary-hours-subtitle');
    if (hoursSub) {
      if (rangeType === 'week') {
        if (weekHours < 35) {
          hoursSub.innerHTML = `<span style="color: #f59e0b; font-weight: 700;">${(35 - weekHours).toFixed(1)} hrs to 35h min</span> • Cap: 45h`;
        } else if (weekHours <= 45) {
          hoursSub.innerHTML = `<span style="color: var(--status-working); font-weight: 700;">✅ 35h min reached</span> (${(45 - weekHours).toFixed(1)}h to 45h max)`;
        } else {
          hoursSub.innerHTML = `<span style="color: #ef4444; font-weight: 700;">⚠️ Max 45h/wk reached (${weekHours}h)</span>`;
        }
      } else {
        hoursSub.textContent = `Target: 35h min – 45h max/week (Sat Optional)`;
      }
    }
    const isStaffDev = (auth && auth.role === 'developer' && auth.devId);
    const loggedInDev = isStaffDev ? store.getDeveloperById(auth.devId) : null;

    if (store.isAdmin()) {
      summaryTotalPayroll.textContent = `$${parseFloat(summary.totalGrossPay).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      summaryTotalPayrollPhp.textContent = `≈ ₱${parseFloat(summary.totalGrossPhp).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} PHP`;
      summaryAvgRate.textContent = `$${parseFloat(summary.avgHourlyPay).toFixed(2)}/hr`;
      summaryAvgRatePhp.textContent = `≈ ₱${parseFloat(summary.avgHourlyPhp).toFixed(2)}/hr`;
    } else {
      summaryTotalPayroll.textContent = 'Confidential 🔒';
      summaryTotalPayrollPhp.textContent = 'Executive Access Only';
      summaryAvgRate.textContent = 'Confidential 🔒';
      summaryAvgRatePhp.textContent = '••••';
    }
    summaryTotalSessions.textContent = summary.totalRecords;

    // Hide dev selector for regular developers
    payrollDevFilter.style.display = store.isAdmin() ? 'block' : 'none';

    // Payslip quick bar for Admin and Staff Developers
    const quickPayslipBar = document.getElementById('quick-payslip-bar');
    if (quickPayslipBar) {
      quickPayslipBar.style.display = (store.isAdmin() || (auth && auth.isAuthenticated && auth.role === 'developer')) ? 'flex' : 'none';
    }
    if (btnPrintReport) {
      btnPrintReport.style.display = store.isAdmin() ? 'inline-flex' : 'none';
    }
    if (btnOpenCoeModal) {
      btnOpenCoeModal.style.display = store.isAdmin() ? 'inline-flex' : 'none';
    }

    // Render Table Rows
    timesheetTableBody.innerHTML = '';
    if (currentFilteredRecords.length === 0) {
      timesheetTableBody.innerHTML = `
        <tr>
          <td colspan="10" style="text-align: center; color: var(--text-muted); padding: 32px;">
            No timesheet records found for the selected filter criteria.
          </td>
        </tr>
      `;
    } else {
      currentFilteredRecords.forEach(rec => {
        const dev = store.getDeveloperById(rec.developerId) || { name: 'Unknown', avatarColor: '#6366f1', initials: '?' };
        const proj = store.getProjectById(rec.projectId);
        const startT = rec.startTime ? new Date(rec.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-';
        const endT = rec.endTime ? new Date(rec.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-';
        const hours = ((rec.workedMinutes || 0) / 60).toFixed(2);
        const isWfh = rec.workLocation === 'wfh';

        const rateUsdVal = (rec.hourlyRate || 0);
        const grossUsdVal = (rec.totalEarnings || 0);
        const ratePhpVal = (rateUsdVal * rate);
        const grossPhpVal = (grossUsdVal * rate);

        const rateDisplay = store.isAdmin() 
          ? `<span>$${rateUsdVal.toFixed(2)}</span><span class="php-subtext">≈ ₱${ratePhpVal.toFixed(2)}</span>`
          : '<span class="confidential-pill">••••</span>';

        const payDisplay = store.isAdmin()
          ? `<span style="color: var(--status-working); font-weight: 700;">$${grossUsdVal.toFixed(2)}</span><span class="php-subtext" style="color: var(--status-working);">≈ ₱${grossPhpVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>`
          : '<span class="confidential-pill">Confidential</span>';

        const isRowOwnerOrAdmin = store.isAdmin() || (auth && auth.isAuthenticated && auth.role === 'developer' && auth.devId === rec.developerId);

        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>
            <div style="display: flex; align-items: center; gap: 10px;">
              <div style="width: 28px; height: 28px; border-radius: 50%; background: ${dev.avatarColor}; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; color: white;">
                ${dev.initials}
              </div>
              <div>
                <strong>${dev.name}</strong>
              </div>
            </div>
          </td>
          <td class="font-mono">${rec.date}</td>
          <td>
            <span class="badge" style="background: ${isWfh ? 'rgba(99, 102, 241, 0.15)' : 'rgba(16, 185, 129, 0.15)'}; color: ${isWfh ? 'var(--accent-cyan)' : 'var(--status-working)'}; font-size: 0.72rem;">
              ${isWfh ? '🏠 WFH' : '🏢 Onsite'}
            </span>
          </td>
          <td>
            <span class="badge badge-working" style="background: rgba(99, 102, 241, 0.15); color: #818cf8; border-color: rgba(99, 102, 241, 0.3);">
              ${proj.name}
            </span>
          </td>
          <td class="font-mono">${startT} - ${endT}</td>
          <td class="font-mono">${rec.breakDurationMinutes || 0}m</td>
          <td class="font-mono" style="font-weight: 700; color: var(--text-primary);">${hours} hrs</td>
          <td class="font-mono">${rateDisplay}</td>
          <td class="font-mono">${payDisplay}</td>
          <td>
            <div style="display: flex; gap: 6px;">
              <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 0.72rem; color: var(--accent-cyan);" onclick="openEditRecordModal('${rec.id}')" title="Edit timesheet record">
                ✏️ Edit
              </button>
              ${isRowOwnerOrAdmin ? `
              <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 0.72rem; color: var(--status-working);" onclick="generateSinglePayslip('${rec.developerId}', '${rec.id}')" title="Generate and print payslip for this entry">
                📄 Slip
              </button>
              ` : ''}
              <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 0.72rem; color: var(--status-danger);" onclick="deleteTimesheetRecord('${rec.id}')" title="Delete record">
                🗑️
              </button>
            </div>
          </td>
        `;
        timesheetTableBody.appendChild(tr);
      });
    }

    // Render Bottom Real-Time Computation & PHP Summary Card
    if (bottomConversionCard) {
      if (store.isAdmin()) {
        bottomUsdTotal.textContent = `$${parseFloat(summary.totalGrossPay).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        bottomPhpTotal.textContent = `₱${parseFloat(summary.totalGrossPhp).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        bottomPhpAvgRate.textContent = `₱${parseFloat(summary.avgHourlyPhp).toFixed(2)} / hr`;
        bottomHoursCount.textContent = `${summary.totalHours} billable hours rendered`;

        // Render Developer-by-Developer Converted Breakdown Grid
        bottomDevBreakdownGrid.innerHTML = '';
        if (summary.byDeveloper.length === 0) {
          bottomDevBreakdownGrid.innerHTML = `<div style="grid-column: span 4; color: var(--text-muted); font-size: 0.82rem;">No developer records to compute.</div>`;
        } else {
          summary.byDeveloper.forEach(item => {
            const dev = item.developer;
            const card = document.createElement('div');
            card.className = 'glass-card';
            card.style.padding = '14px 16px';
            card.style.borderRadius = 'var(--radius-md)';
            card.innerHTML = `
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <div style="width: 24px; height: 24px; border-radius: 50%; background: ${dev.avatarColor || '#6366f1'}; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: 700; color: white;">
                    ${dev.initials || 'DV'}
                  </div>
                  <strong style="font-size: 0.88rem; color: var(--text-primary); text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${dev.name}</strong>
                </div>
                <button class="btn btn-secondary" style="padding: 3px 8px; font-size: 0.72rem; color: var(--accent-cyan);" onclick="openPayslipModal('${dev.id}')" title="Run official payslip for ${dev.name}">
                  📄 Slip
                </button>
              </div>
              <div style="font-size: 0.76rem; color: var(--text-secondary);">${item.hoursWorked} hrs • ${item.sessionCount} session(s)</div>
              <div style="margin-top: 6px; display: flex; justify-content: space-between; align-items: baseline;">
                <span style="font-family: var(--font-mono); font-weight: 700; color: var(--text-primary); font-size: 0.92rem;">$${item.totalEarnings.toFixed(2)}</span>
                <span style="font-family: var(--font-mono); font-weight: 800; color: var(--status-working); font-size: 0.95rem;">₱${parseFloat(item.totalEarningsPhp).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            `;
            bottomDevBreakdownGrid.appendChild(card);
          });
        }
      } else {
        bottomUsdTotal.textContent = 'Confidential 🔒';
        bottomPhpTotal.textContent = 'Confidential 🔒';
        bottomPhpAvgRate.textContent = `Live: $1 = ₱${rate.toFixed(2)}`;
        bottomHoursCount.textContent = `${summary.totalHours} total rendered hours`;
        bottomDevBreakdownGrid.innerHTML = `
          <div style="grid-column: span 4; padding: 20px 24px; text-align: center; color: var(--text-secondary); background: rgba(99, 102, 241, 0.04); border-radius: var(--radius-md); border: 1px solid rgba(99, 102, 241, 0.18);">
            <div style="font-size: 1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 6px;">
              ⏱️ Total Hours Rendered: <span style="color: var(--accent-cyan); font-weight: 800;">${summary.totalHours} billable hours</span>
            </div>
            <div style="font-size: 0.82rem; color: var(--text-muted);">
              💵 Real-Time Currency Exchange Rate: <strong style="color: var(--status-working); font-weight: 700;">$1.00 USD = ₱${rate.toFixed(2)} PHP</strong> • Individual wage details and payslips are locked under Admin PIN 1410.
            </div>
          </div>
        `;
      }
    }
  }

  function populatePayrollDevFilter() {
    const devs = store.getState().developers;
    const quickDevSelect = document.getElementById('quick-payslip-dev-select');
    const quickBarTitle = document.getElementById('quick-payslip-title');
    const quickBarDesc = document.getElementById('quick-payslip-desc');
    const btnQuickRun = document.getElementById('btn-quick-run-payslip');
    const auth = store.getAuth();
    
    if (payrollDevFilter) {
      payrollDevFilter.innerHTML = '<option value="all">All Developers (Team)</option>';
      devs.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d.id;
        opt.textContent = `${d.name} (${d.role.split(' ')[0]})`;
        payrollDevFilter.appendChild(opt);
      });
    }

    if (quickDevSelect) {
      quickDevSelect.innerHTML = '';
      if (!store.isAdmin()) {
        quickDevSelect.style.display = 'none';
        if (quickBarTitle) quickBarTitle.textContent = 'My Official Payslip & Previous Cycles';
        if (quickBarDesc) quickBarDesc.textContent = 'Generate your official payslip statement from any date range, or view your past computed cycles.';
        if (btnQuickRun) {
          btnQuickRun.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg> 📄 View My Payslip & History';
        }
      } else {
        quickDevSelect.style.display = 'inline-block';
        quickDevSelect.disabled = false;
        if (quickBarTitle) quickBarTitle.textContent = 'Run Staff Payslip';
        if (quickBarDesc) quickBarDesc.textContent = 'Select any developer to instantly calculate and generate their official printable payslip voucher.';
        if (btnQuickRun) {
          btnQuickRun.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg> Run & Print Payslip';
        }
        devs.forEach(d => {
          const opt = document.createElement('option');
          opt.value = d.id;
          opt.textContent = `👤 ${d.name} (${d.role})`;
          quickDevSelect.appendChild(opt);
        });
      }
    }
  }

  const btnQuickRunPayslip = document.getElementById('btn-quick-run-payslip');
  if (btnQuickRunPayslip) {
    btnQuickRunPayslip.addEventListener('click', () => {
      const auth = store.getAuth();
      if (!store.isAdmin() && !(auth && auth.isAuthenticated && auth.role === 'developer')) {
        showToast('🔒 Please enter your PIN to access payslips.', 'warning');
        openPinModal();
        return;
      }
      const select = document.getElementById('quick-payslip-dev-select');
      const devId = store.isAdmin() ? (select ? select.value : null) : auth.devId;
      window.openPayslipModal(devId);
    });
  }

  payrollDateFilter.addEventListener('change', () => {
    if (payrollDateFilter.value === 'custom') {
      customDateRangeContainer.style.display = 'flex';
    } else {
      customDateRangeContainer.style.display = 'none';
    }
    renderTimesheetsAndPayroll();
  });

  payrollDevFilter.addEventListener('change', renderTimesheetsAndPayroll);
  payrollProjectFilter.addEventListener('change', renderTimesheetsAndPayroll);
  customStartDate.addEventListener('change', renderTimesheetsAndPayroll);
  customEndDate.addEventListener('change', renderTimesheetsAndPayroll);

  window.deleteTimesheetRecord = function(recordId) {
    if (confirm('Are you sure you want to delete this attendance record?')) {
      store.deleteAttendanceRecord(recordId);
      showToast('Attendance record deleted', 'info');
      renderTimesheetsAndPayroll();
    }
  };

  btnExportCsv.addEventListener('click', () => {
    exporter.exportToCSV(currentFilteredRecords);
    showToast('Exported timesheet records with USD & PHP conversions to CSV', 'success');
  });

  // ==========================================
  // Helper: Date Presets Calculation for Payslip
  // ==========================================
  function computePayslipDatesByPreset(preset) {
    const now = new Date();
    const curYear = now.getFullYear();
    const curMonth = now.getMonth(); // 0-indexed
    const curDay = now.getDate();

    let start = '';
    let end = '';

    if (preset === 'current-cutoff') {
      if (curDay <= 15) {
        start = `${curYear}-${String(curMonth + 1).padStart(2, '0')}-01`;
        end = `${curYear}-${String(curMonth + 1).padStart(2, '0')}-15`;
      } else {
        const lastDay = new Date(curYear, curMonth + 1, 0).getDate();
        start = `${curYear}-${String(curMonth + 1).padStart(2, '0')}-16`;
        end = `${curYear}-${String(curMonth + 1).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
      }
    } else if (preset === 'prev-cutoff') {
      if (curDay > 15) {
        start = `${curYear}-${String(curMonth + 1).padStart(2, '0')}-01`;
        end = `${curYear}-${String(curMonth + 1).padStart(2, '0')}-15`;
      } else {
        const prevMonthDate = new Date(curYear, curMonth, 0);
        const pYear = prevMonthDate.getFullYear();
        const pMonth = prevMonthDate.getMonth() + 1;
        const pLastDay = prevMonthDate.getDate();
        start = `${pYear}-${String(pMonth).padStart(2, '0')}-16`;
        end = `${pYear}-${String(pMonth).padStart(2, '0')}-${String(pLastDay).padStart(2, '0')}`;
      }
    } else if (preset === 'this-month') {
      const lastDay = new Date(curYear, curMonth + 1, 0).getDate();
      start = `${curYear}-${String(curMonth + 1).padStart(2, '0')}-01`;
      end = `${curYear}-${String(curMonth + 1).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
    } else if (preset === 'prev-month') {
      const prevMonthDate = new Date(curYear, curMonth, 0);
      const pYear = prevMonthDate.getFullYear();
      const pMonth = prevMonthDate.getMonth() + 1;
      const pLastDay = prevMonthDate.getDate();
      start = `${pYear}-${String(pMonth).padStart(2, '0')}-01`;
      end = `${pYear}-${String(pMonth).padStart(2, '0')}-${String(pLastDay).padStart(2, '0')}`;
    } else if (preset === 'all') {
      start = '';
      end = '';
    }

    return { start, end };
  }

  // ==========================================
  // 8. Official Payslip Generator & Historical Cycles View
  // ==========================================
  window.openPayslipModal = function(targetDevId = null, targetRecordId = null, customStart = null, customEnd = null, activePreset = null) {
    const auth = store.getAuth();
    const isAdmin = store.isAdmin();
    const isDev = (auth && auth.isAuthenticated && auth.role === 'developer');

    if (!isAdmin && !isDev) {
      showToast('🔒 Please enter your 4-digit PIN to access payslips.', 'warning');
      openPinModal();
      return;
    }

    const state = store.getState();
    const rate = store.getUsdToPhpRate();

    // Determine target developer (staff is strictly bound to own account)
    let devId = isDev ? auth.devId : targetDevId;
    if (!devId) {
      devId = (payrollDevFilter && payrollDevFilter.value !== 'all') ? payrollDevFilter.value : state.activeDeveloperId;
    }

    const dev = store.getDeveloperById(devId) || state.developers[0];

    // Configure developer selector/badge
    if (payslipSelectDev && payslipDevBadgeStatic) {
      if (isAdmin) {
        payslipSelectDev.style.display = 'block';
        payslipDevBadgeStatic.style.display = 'none';
        payslipSelectDev.innerHTML = '';
        state.developers.forEach(d => {
          const opt = document.createElement('option');
          opt.value = d.id;
          opt.textContent = `${d.name} — ${d.role}`;
          if (d.id === dev.id) opt.selected = true;
          payslipSelectDev.appendChild(opt);
        });
        payslipSelectDev.onchange = (e) => {
          window.openPayslipModal(e.target.value, null, payslipStartDate ? payslipStartDate.value : null, payslipEndDate ? payslipEndDate.value : null, payslipPeriodPreset ? payslipPeriodPreset.value : null);
        };
      } else {
        payslipSelectDev.style.display = 'none';
        payslipDevBadgeStatic.style.display = 'inline-block';
        payslipDevBadgeStatic.textContent = `👤 ${dev.name} (${dev.role})`;
      }
    }

    // Determine & set date range
    if (payslipPeriodPreset && payslipStartDate && payslipEndDate) {
      if (customStart !== null || customEnd !== null) {
        payslipStartDate.value = customStart || '';
        payslipEndDate.value = customEnd || '';
        payslipPeriodPreset.value = activePreset || 'custom';
      } else if (activePreset) {
        payslipPeriodPreset.value = activePreset;
        const pDates = computePayslipDatesByPreset(activePreset);
        payslipStartDate.value = pDates.start;
        payslipEndDate.value = pDates.end;
      } else if (!payslipStartDate.value || !payslipEndDate.value) {
        const pDates = computePayslipDatesByPreset('current-cutoff');
        payslipStartDate.value = pDates.start;
        payslipEndDate.value = pDates.end;
        payslipPeriodPreset.value = 'current-cutoff';
      }
    }

    const startVal = payslipStartDate ? payslipStartDate.value : '';
    const endVal = payslipEndDate ? payslipEndDate.value : '';
    const selectedPreset = payslipPeriodPreset ? payslipPeriodPreset.value : 'current-cutoff';

    // Filter dev's records for statement
    let records = state.attendanceRecords.filter(r => r.developerId === dev.id);

    if (targetRecordId) {
      records = records.filter(r => r.id === targetRecordId);
    } else if (selectedPreset !== 'all') {
      if (startVal && endVal) {
        records = records.filter(r => r.date >= startVal && r.date <= endVal);
      } else if (startVal) {
        records = records.filter(r => r.date >= startVal);
      } else if (endVal) {
        records = records.filter(r => r.date <= endVal);
      }
    }

    // Calculate wages and breakdown
    let totalMinutes = 0;
    let totalGrossUsd = 0;
    const projectBreakdown = {};

    records.forEach(r => {
      totalMinutes += (r.workedMinutes || 0);
      totalGrossUsd += (r.totalEarnings || 0);
      const pName = store.getProjectById(r.projectId).name;
      if (!projectBreakdown[pName]) {
        projectBreakdown[pName] = { hours: 0, usd: 0, rateUsd: r.hourlyRate || dev.hourlyRate };
      }
      projectBreakdown[pName].hours += (r.workedMinutes / 60);
      projectBreakdown[pName].usd += (r.totalEarnings || 0);
    });

    const totalGrossPhp = totalGrossUsd * rate;
    const totalHours = (totalMinutes / 60).toFixed(2);

    let dateRangeLabel = 'Custom Range';
    if (targetRecordId && records.length > 0) {
      dateRangeLabel = `Shift Record: ${records[0].date}`;
    } else if (startVal && endVal) {
      dateRangeLabel = `${startVal} to ${endVal}`;
    } else if (selectedPreset === 'all') {
      dateRangeLabel = 'All Work History';
    }

    // Populate Payslip Statement fields
    payslipEmpName.textContent = dev.name;
    payslipEmpRole.textContent = `${dev.role} (${dev.email || 'Diverse Ideas Remote'})`;
    payslipPeriodDates.textContent = `${dateRangeLabel} • ${records.length} Work Session(s)`;
    payslipRateApplied.textContent = `$1.00 USD = ₱${rate.toFixed(2)} PHP`;

    const cleanDateStamp = (startVal || new Date().toISOString().slice(0, 10)).replace(/-/g, '');
    payslipVoucherNo.textContent = `VOUCHER #DIV-${cleanDateStamp}-${dev.id.toUpperCase()}`;

    // Populate rows
    payslipBreakdownRows.innerHTML = '';
    const projKeys = Object.keys(projectBreakdown);
    if (projKeys.length === 0) {
      payslipBreakdownRows.innerHTML = `
        <tr>
          <td>Standard Development Services (No shifts recorded in range)</td>
          <td style="text-align: center;">0.00 hrs</td>
          <td style="text-align: right;">$${dev.hourlyRate.toFixed(2)}</td>
          <td style="text-align: right;">₱${(dev.hourlyRate * rate).toFixed(2)}</td>
          <td style="text-align: right;">$0.00</td>
          <td style="text-align: right;">₱0.00</td>
        </tr>
      `;
    } else {
      projKeys.forEach(pName => {
        const item = projectBreakdown[pName];
        const phpEarned = item.usd * rate;
        const phpRate = item.rateUsd * rate;
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td><strong>${pName}</strong> - Software Engineering</td>
          <td style="text-align: center;">${item.hours.toFixed(2)} hrs</td>
          <td style="text-align: right;">$${item.rateUsd.toFixed(2)}</td>
          <td style="text-align: right;">₱${phpRate.toFixed(2)}</td>
          <td style="text-align: right; font-weight: 700;">$${item.usd.toFixed(2)}</td>
          <td style="text-align: right; font-weight: 700; color: var(--status-working);">₱${phpEarned.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
        </tr>
        `;
        payslipBreakdownRows.appendChild(tr);
      });
    }

    payslipNetUsd.textContent = `$${totalGrossUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;
    payslipNetPhp.textContent = `≈ ₱${totalGrossPhp.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} PHP`;

    const hourlyRateVal = parseFloat(dev.hourlyRate) || 0;
    const hourlyPhpVal = (hourlyRateVal * rate).toFixed(2);

    const elTotalHours = document.getElementById('payslip-total-hours');
    if (elTotalHours) elTotalHours.textContent = `${totalHours} hrs`;

    const elRateBadge = document.getElementById('payslip-rate-badge');
    if (elRateBadge) elRateBadge.textContent = `$${hourlyRateVal.toFixed(2)} / hr (≈ ₱${hourlyPhpVal} / hr)`;

    const elFootHours = document.getElementById('payslip-foot-total-hours');
    if (elFootHours) elFootHours.textContent = `${totalHours} hrs`;

    const elFootUsd = document.getElementById('payslip-foot-total-usd');
    if (elFootUsd) elFootUsd.textContent = `$${totalGrossUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    const elFootPhp = document.getElementById('payslip-foot-total-php');
    if (elFootPhp) elFootPhp.textContent = `₱${totalGrossPhp.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    const elNetHours = document.getElementById('payslip-net-hours-badge');
    if (elNetHours) elNetHours.textContent = totalHours;

    const elNetFormula = document.getElementById('payslip-net-calc-formula');
    if (elNetFormula) {
      elNetFormula.textContent = `Auto-computed: ${totalHours} hrs rendered × $${hourlyRateVal.toFixed(2)}/hr = $${totalGrossUsd.toFixed(2)} USD (≈ ₱${totalGrossPhp.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} PHP @ ₱${rate.toFixed(2)}/$)`;
    }

    // ==========================================
    // Render Previous Computed Payslips & Cutoff History
    // ==========================================
    const allDevRecords = state.attendanceRecords.filter(r => r.developerId === dev.id);
    const historyDevBadge = document.getElementById('payslip-history-dev-badge');
    if (historyDevBadge) historyDevBadge.textContent = `Employee: ${dev.name} (${dev.role})`;

    // Group records by semi-monthly pay periods
    const cycleMap = {};
    allDevRecords.forEach(r => {
      if (!r.date) return;
      const parts = r.date.split('-');
      if (parts.length < 3) return;
      const y = parts[0];
      const m = parts[1];
      const d = parseInt(parts[2], 10);
      const isCutoff1 = (d <= 15);
      const cycleKey = `${y}-${m}-${isCutoff1 ? 'C1' : 'C2'}`;

      if (!cycleMap[cycleKey]) {
        const lastDayOfMonth = new Date(parseInt(y, 10), parseInt(m, 10), 0).getDate();
        const cStart = `${y}-${m}-${isCutoff1 ? '01' : '16'}`;
        const cEnd = `${y}-${m}-${isCutoff1 ? '15' : String(lastDayOfMonth).padStart(2, '0')}`;
        const label = `${y}-${m} ${isCutoff1 ? '1st Half (01–15)' : '2nd Half (16–End)'}`;
        cycleMap[cycleKey] = {
          key: cycleKey,
          start: cStart,
          end: cEnd,
          label,
          minutes: 0,
          grossUsd: 0,
          sessions: 0,
          year: parseInt(y, 10),
          month: parseInt(m, 10),
          cutoff: isCutoff1 ? 1 : 2
        };
      }

      cycleMap[cycleKey].minutes += (r.workedMinutes || 0);
      cycleMap[cycleKey].grossUsd += (r.totalEarnings || 0);
      cycleMap[cycleKey].sessions += 1;
    });

    const sortedCycles = Object.values(cycleMap).sort((a, b) => {
      if (a.year !== b.year) return b.year - a.year;
      if (a.month !== b.month) return b.month - a.month;
      return b.cutoff - a.cutoff;
    });

    if (payslipHistoryCount) payslipHistoryCount.textContent = sortedCycles.length;

    if (payslipHistoryTableBody) {
      payslipHistoryTableBody.innerHTML = '';
      if (sortedCycles.length === 0) {
        payslipHistoryTableBody.innerHTML = `
          <tr>
            <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 24px;">
              No historical pay periods or attendance logs found for ${dev.name}.
            </td>
          </tr>
        `;
      } else {
        const todayStr = new Date().toISOString().slice(0, 10);
        sortedCycles.forEach(c => {
          const cHours = (c.minutes / 60).toFixed(2);
          const cPhp = c.grossUsd * rate;
          const isActive = (todayStr >= c.start && todayStr <= c.end);
          const isSelected = (startVal === c.start && endVal === c.end);

          const tr = document.createElement('tr');
          if (isSelected) tr.style.background = 'rgba(99, 102, 241, 0.08)';
          tr.innerHTML = `
            <td>
              <strong>${c.label}</strong>
              <div style="font-size: 0.74rem; color: var(--text-muted); font-family: var(--font-mono);">${c.start} to ${c.end}</div>
            </td>
            <td style="text-align: center;">${c.sessions} shift(s)</td>
            <td style="font-weight: 700; color: var(--accent-cyan);">${cHours} hrs</td>
            <td style="font-weight: 700; color: var(--text-primary);">$${c.grossUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            <td style="font-weight: 700; color: var(--status-working);">₱${cPhp.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            <td>
              <span class="badge ${isActive ? 'badge-working' : ''}" style="${isActive ? '' : 'background: rgba(148, 163, 184, 0.15); color: var(--text-secondary);'} font-size: 0.72rem;">
                ${isActive ? '⚡ Active Cycle' : '✅ Closed Cutoff'}
              </span>
            </td>
            <td>
              <button class="btn btn-primary btn-sm" style="padding: 4px 10px; font-size: 0.74rem;" onclick="loadPayslipHistoryCycle('${dev.id}', '${c.start}', '${c.end}')" title="Load this pay cycle into the printable payslip statement">
                📄 View / Print
              </button>
            </td>
          `;
          payslipHistoryTableBody.appendChild(tr);
        });
      }
    }

    // Reset view to Statement tab
    if (payslipTabBtnStatement && payslipTabBtnHistory && payslipPrintableContent && payslipHistoryContent) {
      payslipTabBtnStatement.className = 'btn btn-sm btn-primary';
      payslipTabBtnStatement.style.fontWeight = '700';
      payslipTabBtnHistory.className = 'btn btn-sm btn-secondary';
      payslipTabBtnHistory.style.fontWeight = '600';
      payslipPrintableContent.style.display = 'block';
      payslipHistoryContent.style.display = 'none';
      if (btnPrintPayslipDirect) btnPrintPayslipDirect.style.display = 'inline-flex';
    }

    modalPayslipPreview.classList.add('active');
  };

  window.loadPayslipHistoryCycle = function(devId, startDate, endDate) {
    window.openPayslipModal(devId, null, startDate, endDate, 'custom');
    showToast(`Loaded pay cycle ${startDate} to ${endDate}`, 'info');
  };

  window.generateSinglePayslip = function(devId, recordId) {
    const auth = store.getAuth();
    if (!store.isAdmin() && !(auth && auth.isAuthenticated && auth.role === 'developer' && auth.devId === devId)) {
      showToast('🔒 Please enter your PIN to access this payslip.', 'warning');
      openPinModal();
      return;
    }
    window.openPayslipModal(devId, recordId);
  };

  // Payslip Modal Event Handlers (Preset, Custom Date, Tabs)
  if (payslipPeriodPreset) {
    payslipPeriodPreset.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val !== 'custom') {
        const pDates = computePayslipDatesByPreset(val);
        if (payslipStartDate) payslipStartDate.value = pDates.start;
        if (payslipEndDate) payslipEndDate.value = pDates.end;
      }
      const devId = payslipSelectDev ? payslipSelectDev.value : null;
      window.openPayslipModal(devId, null, payslipStartDate.value, payslipEndDate.value, val);
    });
  }

  if (btnPayslipApplyDates) {
    btnPayslipApplyDates.addEventListener('click', () => {
      const devId = payslipSelectDev ? payslipSelectDev.value : null;
      window.openPayslipModal(devId, null, payslipStartDate.value, payslipEndDate.value, 'custom');
    });
  }

  if (payslipStartDate) {
    payslipStartDate.addEventListener('change', () => {
      if (payslipPeriodPreset) payslipPeriodPreset.value = 'custom';
    });
  }

  if (payslipEndDate) {
    payslipEndDate.addEventListener('change', () => {
      if (payslipPeriodPreset) payslipPeriodPreset.value = 'custom';
    });
  }

  if (payslipTabBtnStatement && payslipTabBtnHistory) {
    payslipTabBtnStatement.addEventListener('click', () => {
      payslipTabBtnStatement.className = 'btn btn-sm btn-primary';
      payslipTabBtnStatement.style.fontWeight = '700';
      payslipTabBtnHistory.className = 'btn btn-sm btn-secondary';
      payslipTabBtnHistory.style.fontWeight = '600';
      payslipPrintableContent.style.display = 'block';
      payslipHistoryContent.style.display = 'none';
      if (btnPrintPayslipDirect) btnPrintPayslipDirect.style.display = 'inline-flex';
    });
    payslipTabBtnHistory.addEventListener('click', () => {
      payslipTabBtnHistory.className = 'btn btn-sm btn-primary';
      payslipTabBtnHistory.style.fontWeight = '700';
      payslipTabBtnStatement.className = 'btn btn-sm btn-secondary';
      payslipTabBtnStatement.style.fontWeight = '600';
      payslipHistoryContent.style.display = 'block';
      payslipPrintableContent.style.display = 'none';
      if (btnPrintPayslipDirect) btnPrintPayslipDirect.style.display = 'none';
    });
  }

  if (btnPrintReport) {
    btnPrintReport.addEventListener('click', () => {
      if (!store.isAdmin()) {
        showToast('🔒 Access Restricted: Payslip generation is confidential and strictly exclusive to Administrator (Master PIN 1410).', 'warning');
        return;
      }
      window.openPayslipModal();
    });
  }

  if (btnClosePayslip) {
    btnClosePayslip.addEventListener('click', () => modalPayslipPreview.classList.remove('active'));
  }
  if (btnClosePayslipFooter) {
    btnClosePayslipFooter.addEventListener('click', () => modalPayslipPreview.classList.remove('active'));
  }
  if (btnPrintPayslipDirect) {
    btnPrintPayslipDirect.addEventListener('click', () => {
      // Ensure statement view is active and history is hidden before printing
      if (payslipPrintableContent) payslipPrintableContent.style.display = 'block';
      if (payslipHistoryContent) payslipHistoryContent.style.display = 'none';
      if (payslipTabBtnStatement) {
        payslipTabBtnStatement.className = 'btn btn-sm btn-primary';
        payslipTabBtnStatement.style.fontWeight = '700';
      }
      if (payslipTabBtnHistory) {
        payslipTabBtnHistory.className = 'btn btn-sm btn-secondary';
        payslipTabBtnHistory.style.fontWeight = '600';
      }
      setTimeout(() => {
        window.print();
      }, 50);
    });
  }

  window.addEventListener('beforeprint', () => {
    // Force history tab to hide and printable payslip voucher to show
    if (modalPayslipPreview && modalPayslipPreview.classList.contains('active')) {
      if (payslipPrintableContent) payslipPrintableContent.style.display = 'block';
      if (payslipHistoryContent) payslipHistoryContent.style.display = 'none';
    }
    if (store.isAdmin() && modalCoePreview && modalCoePreview.classList.contains('active')) {
      document.body.classList.add('printing-coe');
    } else if (modalPayslipPreview && !modalPayslipPreview.classList.contains('active') && (!modalCoePreview || !modalCoePreview.classList.contains('active'))) {
      document.body.classList.remove('printing-coe');
      window.openPayslipModal();
    }
  });

  window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing-coe');
  });

  // ==========================================
  // 8B. Official Certificate of Employment (COE) Generator & Print Controller (Admin Exclusive PIN 1410)
  // ==========================================
  window.openCOEModal = function(targetDevId = null) {
    if (!store.isAdmin()) {
      showToast('🔒 Access Restricted: Certificate of Employment (COE) generation is confidential and strictly exclusive to Administrator (Master PIN 1410).', 'warning');
      return;
    }

    const state = store.getState();
    const rate = store.getUsdToPhpRate();

    let devId = targetDevId;
    if (!devId) {
      devId = (payrollDevFilter && payrollDevFilter.value !== 'all') ? payrollDevFilter.value : state.activeDeveloperId;
    }

    let dev = store.getDeveloperById(devId) || state.developers[0];

    const coeSelectDev = document.getElementById('coe-select-dev');
    const coeInputStartDate = document.getElementById('coe-input-start-date');
    const coeSelectPurpose = document.getElementById('coe-select-purpose');
    const coeInputCustomPurpose = document.getElementById('coe-input-custom-purpose');
    const coeCustomPurposeRow = document.getElementById('coe-custom-purpose-row');
    const coeToggleMonthlyGross = document.getElementById('coe-toggle-monthly-gross');
    const coeToggleHourlyRate = document.getElementById('coe-toggle-hourly-rate');
    const coeToggleAvgHistory = document.getElementById('coe-toggle-avg-history');
    const coeForexIndicator = document.getElementById('coe-forex-indicator');

    if (coeForexIndicator) {
      coeForexIndicator.textContent = `1 USD = ₱${rate.toFixed(2)} PHP`;
    }

    // Populate developer dropdown
    if (coeSelectDev) {
      coeSelectDev.innerHTML = '';
      state.developers.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d.id;
        opt.textContent = `${d.name} — ${d.role}`;
        if (d.id === dev.id) opt.selected = true;
        coeSelectDev.appendChild(opt);
      });
      coeSelectDev.onchange = (e) => {
        const selectedDev = store.getDeveloperById(e.target.value);
        if (selectedDev) {
          dev = selectedDev;
          if (coeInputStartDate) coeInputStartDate.value = dev.startDate || '2023-10-01';
          renderCOEDocument();
        }
      };
    }

    if (coeInputStartDate) {
      coeInputStartDate.value = dev.startDate || '2023-10-01';
      coeInputStartDate.onchange = renderCOEDocument;
    }

    if (coeSelectPurpose) {
      coeSelectPurpose.onchange = (e) => {
        if (e.target.value === 'custom') {
          if (coeCustomPurposeRow) coeCustomPurposeRow.style.display = 'block';
        } else {
          if (coeCustomPurposeRow) coeCustomPurposeRow.style.display = 'none';
        }
        renderCOEDocument();
      };
    }

    if (coeInputCustomPurpose) {
      coeInputCustomPurpose.oninput = renderCOEDocument;
    }

    [coeToggleMonthlyGross, coeToggleHourlyRate, coeToggleAvgHistory].forEach(chk => {
      if (chk) chk.onchange = renderCOEDocument;
    });

    function getOrdinal(n) {
      const s = ['th', 'st', 'nd', 'rd'];
      const v = n % 100;
      return n + (s[(v - 20) % 10] || s[v] || s[0]);
    }

    function renderCOEDocument() {
      const currentRate = store.getUsdToPhpRate();
      const devHourlyRate = parseFloat(dev.hourlyRate) || 0;
      const hourlyPhp = devHourlyRate * currentRate;

      // Clean developer name
      const rawName = dev.name || 'Developer';
      let fullName = rawName;
      let firstName = rawName;
      let politeName = `Mr. ${rawName}`;
      if (rawName.includes(',')) {
        const parts = rawName.split(',');
        const lName = parts[0].trim();
        const fName = parts[1].trim();
        fullName = `${fName} ${lName}`;
        firstName = fName.split(' ')[0];
        const isFemale = ['Cyreh', 'Ella', 'Tefanny'].some(n => fName.includes(n));
        politeName = `${isFemale ? 'Ms.' : 'Mr.'} ${fName} ${lName}`;
      } else {
        firstName = rawName.split(' ')[0];
        const isFemale = ['Cyreh', 'Ella', 'Tefanny'].some(n => rawName.includes(n));
        politeName = `${isFemale ? 'Ms.' : 'Mr.'} ${rawName}`;
      }

      // Start Date formatting
      const startVal = coeInputStartDate ? coeInputStartDate.value : (dev.startDate || '2023-10-01');
      let formattedStartDate = 'October 1, 2023';
      if (startVal) {
        const sD = new Date(startVal + 'T00:00:00');
        if (!isNaN(sD.getTime())) {
          formattedStartDate = sD.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        }
      }

      // Purpose resolution
      let purposeText = 'Auto Loan / Car Financing Application';
      if (coeSelectPurpose) {
        if (coeSelectPurpose.value === 'custom') {
          purposeText = (coeInputCustomPurpose && coeInputCustomPurpose.value.trim()) ? coeInputCustomPurpose.value.trim() : 'Loan & Financial Verification';
        } else {
          purposeText = coeSelectPurpose.value;
        }
      }

      // Document reference & date
      const today = new Date();
      const issueDayStr = getOrdinal(today.getDate());
      const issueMonthYearStr = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      const fullDateStr = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      const refCode = `COE-DIV-${today.getFullYear()}-${dev.id.toUpperCase().replace(/[^A-Z0-9]/g, '')}-${String(Date.now()).slice(-4)}`;

      // Update text nodes
      const elDocRef = document.getElementById('coe-doc-ref');
      if (elDocRef) elDocRef.textContent = `REF: ${refCode}`;

      const elDocDate = document.getElementById('coe-doc-date');
      if (elDocDate) elDocDate.textContent = fullDateStr;

      const elEmpFullName = document.getElementById('coe-emp-fullname');
      if (elEmpFullName) elEmpFullName.textContent = fullName.toUpperCase();

      const elEmpRole = document.getElementById('coe-emp-role');
      if (elEmpRole) elEmpRole.textContent = dev.role;

      const elEmpStartDate = document.getElementById('coe-emp-startdate');
      if (elEmpStartDate) elEmpStartDate.textContent = formattedStartDate;

      const elEmpFirstName = document.getElementById('coe-emp-firstname');
      if (elEmpFirstName) elEmpFirstName.textContent = firstName;

      const elPurposeEmpName = document.getElementById('coe-purpose-emp-name');
      if (elPurposeEmpName) elPurposeEmpName.textContent = politeName;

      const elPurposeText = document.getElementById('coe-purpose-text');
      if (elPurposeText) elPurposeText.textContent = purposeText;

      const elIssueDay = document.getElementById('coe-issue-day');
      if (elIssueDay) elIssueDay.textContent = issueDayStr;

      const elIssueMonthYear = document.getElementById('coe-issue-month-year');
      if (elIssueMonthYear) elIssueMonthYear.textContent = issueMonthYearStr;

      const elFooterRef = document.getElementById('coe-footer-ref');
      if (elFooterRef) elFooterRef.textContent = `#${refCode}`;

      // Calculate monthly regular earnings (standard 40 hrs/week = 160.00 hrs/month)
      const monthlyHours = 160;
      const monthlyGrossUsd = devHourlyRate * monthlyHours;
      const monthlyGrossPhp = monthlyGrossUsd * currentRate;

      // Calculate recent actual earnings
      const allDevRecords = (state.attendanceRecords || []).filter(r => r.developerId === dev.id);
      let totalPastGrossUsd = 0;
      allDevRecords.forEach(r => {
        totalPastGrossUsd += (r.totalEarnings || 0);
      });
      const avgMonthlyUsd = totalPastGrossUsd > 0 ? (totalPastGrossUsd > monthlyGrossUsd ? totalPastGrossUsd : monthlyGrossUsd) : monthlyGrossUsd;
      const avgMonthlyPhp = avgMonthlyUsd * currentRate;

      // Populate Compensation rows
      const compRows = document.getElementById('coe-compensation-rows');
      if (compRows) {
        compRows.innerHTML = '';

        if (!coeToggleMonthlyGross || coeToggleMonthlyGross.checked) {
          const tr1 = document.createElement('tr');
          tr1.innerHTML = `
            <td><strong>Monthly Gross Compensation</strong> (Estimated)</td>
            <td style="text-align: right; font-weight: 800; font-family: var(--font-mono); color: var(--text-primary);">$${monthlyGrossUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</td>
            <td style="text-align: right; font-weight: 800; font-family: var(--font-mono); color: var(--status-working);">₱${monthlyGrossPhp.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} PHP</td>
            <td>Based on regular 40 hrs/week (160 billable hrs/month)</td>
          `;
          compRows.appendChild(tr1);
        }

        if (!coeToggleHourlyRate || coeToggleHourlyRate.checked) {
          const tr2 = document.createElement('tr');
          tr2.innerHTML = `
            <td><strong>Regular Hourly Pay Rate</strong></td>
            <td style="text-align: right; font-family: var(--font-mono); font-weight: 700;">$${devHourlyRate.toFixed(2)} / hr</td>
            <td style="text-align: right; font-family: var(--font-mono); font-weight: 700; color: var(--status-working);">₱${hourlyPhp.toFixed(2)} / hr</td>
            <td>Prevailing Forex: $1.00 USD = ₱${currentRate.toFixed(2)} PHP</td>
          `;
          compRows.appendChild(tr2);
        }

        if (!coeToggleAvgHistory || coeToggleAvgHistory.checked) {
          const tr3 = document.createElement('tr');
          tr3.innerHTML = `
            <td><strong>Average Monthly Net Remuneration</strong></td>
            <td style="text-align: right; font-family: var(--font-mono); font-weight: 700;">$${avgMonthlyUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</td>
            <td style="text-align: right; font-family: var(--font-mono); font-weight: 700; color: var(--status-working);">₱${avgMonthlyPhp.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} PHP</td>
            <td>Verified historical rendered project milestones</td>
          `;
          compRows.appendChild(tr3);
        }

        const tr4 = document.createElement('tr');
        tr4.innerHTML = `
          <td><strong>Employment Status & Nature</strong></td>
          <td colspan="2" style="font-weight: 700; color: var(--accent-cyan); text-align: center;">Active / Full-Time Software Developer</td>
          <td>Direct Developer Services (No Work, No Pay)</td>
        `;
        compRows.appendChild(tr4);
      }
    }

    renderCOEDocument();
    modalCoePreview.classList.add('active');
  };

  // Bind COE Action Buttons
  if (btnOpenCoeModal) {
    btnOpenCoeModal.addEventListener('click', () => {
      window.openCOEModal();
    });
  }

  if (btnQuickRunCoe) {
    btnQuickRunCoe.addEventListener('click', () => {
      const select = document.getElementById('quick-payslip-dev-select');
      const devId = select ? select.value : null;
      window.openCOEModal(devId);
    });
  }

  if (btnCardMyCoe) {
    btnCardMyCoe.addEventListener('click', () => {
      window.openCOEModal();
    });
  }

  if (btnCloseCoe) {
    btnCloseCoe.addEventListener('click', () => modalCoePreview.classList.remove('active'));
  }

  if (btnCloseCoeFooter) {
    btnCloseCoeFooter.addEventListener('click', () => modalCoePreview.classList.remove('active'));
  }

  if (btnPrintCoeDirect) {
    btnPrintCoeDirect.addEventListener('click', () => {
      document.body.classList.add('printing-coe');
      window.print();
    });
  }

  // ==========================================
  // 7. Enterprise Settings View (Jibble Suite Style)
  // ==========================================
  function initSettingsSubtabs() {
    const subtabBtns = document.querySelectorAll('.settings-subtab-btn');
    const subpanes = document.querySelectorAll('.settings-subpane');

    subtabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-subtab');
        subtabBtns.forEach(b => b.classList.remove('active'));
        subpanes.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const targetPane = document.getElementById(targetId);
        if (targetPane) targetPane.classList.add('active');
      });
    });
  }

  function renderOrganizationSettings() {
    const org = store.getOrganization();
    const nameEl = document.getElementById('setting-org-name');
    const indEl = document.getElementById('setting-org-industry');
    const addrEl = document.getElementById('setting-org-address');
    const taxEl = document.getElementById('setting-org-tax');
    const prefixEl = document.getElementById('setting-org-prefix');

    if (nameEl) nameEl.value = org.companyName || 'Diverse Ideas GMBH';
    if (indEl) indEl.value = org.industry || '';
    if (addrEl) addrEl.value = org.address || '';
    if (taxEl) taxEl.value = org.taxId || '';
    if (prefixEl) prefixEl.value = org.voucherPrefix || 'DIV';
  }

  const formSettingsOrg = document.getElementById('form-settings-org');
  if (formSettingsOrg) {
    formSettingsOrg.addEventListener('submit', (e) => {
      e.preventDefault();
      const companyName = document.getElementById('setting-org-name').value.trim();
      const industry = document.getElementById('setting-org-industry').value.trim();
      const address = document.getElementById('setting-org-address').value.trim();
      const taxId = document.getElementById('setting-org-tax').value.trim();
      const voucherPrefix = document.getElementById('setting-org-prefix').value.trim().toUpperCase() || 'DIV';

      store.updateOrganization({ companyName, industry, address, taxId, voucherPrefix });
      showToast('Organization profile saved successfully!', 'success');
      renderAll();
    });
  }

  // Admin Master PIN Update Form (Settings)
  const formSettingsAdminPin = document.getElementById('form-settings-admin-pin');
  if (formSettingsAdminPin) {
    formSettingsAdminPin.addEventListener('submit', (e) => {
      e.preventDefault();
      const currentPin = document.getElementById('setting-current-admin-pin').value.trim();
      const newPin = document.getElementById('setting-new-admin-pin').value.trim();
      const confirmPin = document.getElementById('setting-confirm-admin-pin').value.trim();

      if (!store.isAdminPin(currentPin)) {
        alert('❌ Current Admin PIN is incorrect.');
        document.getElementById('setting-current-admin-pin').focus();
        return;
      }

      if (!/^\d{4}$/.test(newPin)) {
        alert('❌ New Admin PIN must be exactly 4 numeric digits.');
        document.getElementById('setting-new-admin-pin').focus();
        return;
      }

      if (newPin !== confirmPin) {
        alert('❌ New Admin PIN and confirmation PIN do not match.');
        document.getElementById('setting-confirm-admin-pin').focus();
        return;
      }

      store.setAdminPin(newPin);
      showToast(`🔐 Master Admin PIN updated to ${newPin}!`, 'success');
      formSettingsAdminPin.reset();
      renderAll();
    });
  }

  function renderScheduleSettings() {
    const sched = store.getWorkSchedules();
    const startEl = document.getElementById('setting-shift-start');
    const endEl = document.getElementById('setting-shift-end');
    const wfhEl = document.getElementById('setting-wfh-days');
    const graceEl = document.getElementById('setting-grace-mins');
    const minHoursEl = document.getElementById('setting-min-hours');
    const maxHoursEl = document.getElementById('setting-max-hours');
    const satPolicyEl = document.getElementById('setting-saturday-policy');
    const autoTimeoutEl = document.getElementById('setting-auto-timeout-enabled');

    if (startEl) startEl.value = sched.shiftStart || '09:00';
    if (endEl) endEl.value = sched.shiftEnd || '17:00';
    if (wfhEl) wfhEl.value = Array.isArray(sched.wfhDays) ? sched.wfhDays.join(', ') : (sched.wfhDays || 'Monday');
    if (graceEl) graceEl.value = sched.gracePeriodMins || 15;
    if (minHoursEl) minHoursEl.value = sched.minWeeklyHours || 35;
    if (maxHoursEl) maxHoursEl.value = sched.maxWeeklyHours || 45;
    if (satPolicyEl) satPolicyEl.value = sched.saturdayPolicy || 'Optional / Rest Day (Walay pugsanay)';
    if (autoTimeoutEl) autoTimeoutEl.checked = sched.autoTimeoutEnabled !== false;

    // Update greeting weekday text & shift pill
    const greetingWeekdayText = document.getElementById('greeting-weekday-text');
    if (greetingWeekdayText) {
      greetingWeekdayText.textContent = `Official Shift: 09:00 AM – 05:00 PM (WFH Mondays • 35h min / 45h max)`;
    }
    const terminalShiftText = document.getElementById('terminal-shift-schedule-text');
    if (terminalShiftText) {
      terminalShiftText.textContent = `Shift Schedule: 09:00 AM – 05:00 PM`;
    }
  }

  const formSettingsSchedules = document.getElementById('form-settings-schedules');
  if (formSettingsSchedules) {
    formSettingsSchedules.addEventListener('submit', (e) => {
      e.preventDefault();
      const shiftStart = document.getElementById('setting-shift-start').value;
      const shiftEnd = document.getElementById('setting-shift-end').value;
      const rawWfh = document.getElementById('setting-wfh-days').value;
      const wfhDays = rawWfh.split(',').map(s => s.trim()).filter(Boolean);
      const gracePeriodMins = parseInt(document.getElementById('setting-grace-mins').value) || 15;
      const minWeeklyHours = parseFloat(document.getElementById('setting-min-hours').value) || 35;
      const maxWeeklyHours = parseFloat(document.getElementById('setting-max-hours').value) || 45;
      const autoTimeoutEnabled = document.getElementById('setting-auto-timeout-enabled') ? document.getElementById('setting-auto-timeout-enabled').checked : true;

      store.updateWorkSchedules({ shiftStart, shiftEnd, wfhDays, gracePeriodMins, minWeeklyHours, maxWeeklyHours, autoTimeoutEnabled });
      showToast('Work schedule & auto-timeout policy updated (09:00 AM - 05:00 PM)!', 'success');
      renderAll();
    });
  }

  function renderSettings() {
    const state = store.getState();
    renderOrganizationSettings();
    renderScheduleSettings();
    renderGpsSettings();
    renderFeatureToggles();

    settingsDevTableBody.innerHTML = '';
    state.developers.forEach(dev => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div style="display: flex; align-items: center; gap: 10px;">
            <div style="width: 32px; height: 32px; border-radius: 50%; background: ${dev.avatarColor}; display: flex; align-items: center; justify-content: center; font-weight: 700; color: white;">
              ${dev.initials}
            </div>
            <div>
              <div style="font-weight: 600;">${dev.name}</div>
              <div style="font-size: 0.75rem; color: var(--text-muted);">${dev.email}</div>
            </div>
          </div>
        </td>
        <td>${dev.role}</td>
        <td class="font-mono" style="font-weight: 700; color: var(--status-working);">
          ${dev.currencySymbol}${dev.hourlyRate.toFixed(2)} / hr (PIN: ${dev.pin})
        </td>
        <td>
          <span class="badge ${dev.status === 'working' ? 'badge-working' : (dev.status === 'break' ? 'badge-break' : 'badge-offline')}">
            ${dev.status.toUpperCase()}
          </span>
        </td>
        <td>
          <div style="display: flex; gap: 6px; flex-wrap: wrap;">
            <button class="btn btn-primary" style="padding: 6px 12px; font-size: 0.78rem;" onclick="openPayslipModal('${dev.id}')" title="Generate and print official payslip for ${dev.name}">
              📄 Run Payslip
            </button>
            <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 0.78rem; color: #818cf8; border-color: rgba(99, 102, 241, 0.4);" onclick="openCOEModal('${dev.id}')" title="Generate Certificate of Employment with Compensation for ${dev.name}">
              📜 COE
            </button>
            <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 0.78rem;" onclick="editDeveloperModal('${dev.id}')" title="Edit rate, PIN, and leave credits">
              ✏️ Edit Profile
            </button>
            <button class="btn btn-danger" style="padding: 6px 10px; font-size: 0.78rem;" onclick="deleteDeveloperConfirm('${dev.id}')" title="Remove developer">
              Remove
            </button>
          </div>
        </td>
      `;
      settingsDevTableBody.appendChild(tr);
    });

    settingsProjectTableBody.innerHTML = '';
    state.projects.forEach(p => {
      const tr = document.createElement('tr');
      const isAct = p.status === 'Active';
      
      let actionButtons = '';
      if (store.isAdmin()) {
        actionButtons = `
          <div style="display: flex; gap: 6px;">
            <button class="btn btn-secondary" style="padding: 4px 10px; font-size: 0.78rem;" onclick="openEditProjectModal('${p.id}')" title="Edit project code, name and status">
              ✏️ Edit
            </button>
            <button class="btn btn-danger" style="padding: 4px 10px; font-size: 0.78rem;" onclick="deleteProjectConfirm('${p.id}')" title="Delete project">
              🗑️ Delete
            </button>
          </div>
        `;
      } else {
        actionButtons = `<span style="font-size: 0.75rem; color: var(--text-muted);">Admin Protected</span>`;
      }

      tr.innerHTML = `
        <td><span class="badge ${isAct ? 'badge-working' : 'badge-offline'}" style="font-family: var(--font-mono); font-weight: 700;">${p.code}</span></td>
        <td>
          <div style="font-weight: 600; color: var(--text-primary);">${p.name}</div>
        </td>
        <td style="font-size: 0.82rem; color: var(--text-secondary); max-width: 250px;">${p.description || '—'}</td>
        <td>
          <span class="badge ${isAct ? 'badge-working' : 'badge-offline'}" style="font-size: 0.72rem;">
            ${isAct ? '🟢 Active' : '⚪ Archived'}
          </span>
        </td>
        <td>${actionButtons}</td>
      `;
      settingsProjectTableBody.appendChild(tr);
    });
  }

  // ==========================================
  // Feature Sliders & Modular Policy Controller (No Work, No Pay Mode)
  // ==========================================
  const featureConfigs = [
    {
      id: 'switch-feature-leaves',
      badgeId: 'badge-feature-leaves',
      key: 'leaveCreditsEnabled',
      activeText: 'Active (Paid Leaves Mode)',
      disabledText: 'Disabled (No Work No Pay)',
      activeClass: 'badge-working',
      disabledClass: 'badge-offline'
    },
    {
      id: 'switch-feature-overtime',
      badgeId: 'badge-feature-overtime',
      key: 'overtimeFilingEnabled',
      activeText: 'Active (Filing Enabled)',
      disabledText: 'Disabled (Direct Clock)',
      activeClass: 'badge-working',
      disabledClass: 'badge-offline'
    },
    {
      id: 'switch-feature-undertime',
      badgeId: 'badge-feature-undertime',
      key: 'undertimeFilingEnabled',
      activeText: 'Active (Filing Enabled)',
      disabledText: 'Disabled (Direct Deduction)',
      activeClass: 'badge-working',
      disabledClass: 'badge-offline'
    },
    {
      id: 'switch-feature-coa',
      badgeId: 'badge-feature-coa',
      key: 'coaFilingEnabled',
      activeText: 'Active (Recommended)',
      disabledText: 'Disabled',
      activeClass: 'badge-working',
      disabledClass: 'badge-offline'
    },
    {
      id: 'switch-feature-schedule',
      badgeId: 'badge-feature-schedule',
      key: 'scheduleNoticeEnabled',
      activeText: 'Active',
      disabledText: 'Disabled',
      activeClass: 'badge-working',
      disabledClass: 'badge-offline'
    },
    {
      id: 'switch-feature-forex',
      badgeId: 'badge-feature-forex',
      key: 'forexTickerEnabled',
      activeText: 'Active',
      disabledText: 'Disabled',
      activeClass: 'badge-working',
      disabledClass: 'badge-offline'
    },
    {
      id: 'switch-feature-holidays',
      badgeId: 'badge-feature-holidays',
      key: 'holidaysCalendarEnabled',
      activeText: 'Active',
      disabledText: 'Disabled',
      activeClass: 'badge-working',
      disabledClass: 'badge-offline'
    },
    {
      id: 'switch-feature-gps',
      badgeId: 'badge-feature-gps',
      key: 'gpsGeofenceEnabled',
      activeText: 'Active (Strict Office Check)',
      disabledText: 'Disabled (Anywhere)',
      activeClass: 'badge-working',
      disabledClass: 'badge-offline'
    }
  ];

  let featureListenersInitialized = false;

  function renderFeatureToggles() {
    featureConfigs.forEach(cfg => {
      const el = document.getElementById(cfg.id);
      const isEnabled = store.isFeatureEnabled(cfg.key);

      if (el) {
        el.checked = isEnabled;
        if (!featureListenersInitialized) {
          el.addEventListener('change', (e) => {
            if (!store.isAdmin()) {
              e.preventDefault();
              el.checked = !el.checked;
              showToast('🔒 Access Restricted: Only the Administrator can modify feature policy sliders.', 'warning');
              return;
            }
            const checked = el.checked;
            store.setFeature(cfg.key, checked);
            updateFeatureBadge(cfg, checked);
            applyFeatureVisibility();
            showToast(`${cfg.key.replace('Enabled', '')} feature is now ${checked ? 'enabled' : 'disabled'}.`, 'info');
          });
        }
      }
      updateFeatureBadge(cfg, isEnabled);
    });
    featureListenersInitialized = true;
  }

  function updateFeatureBadge(cfg, isEnabled) {
    const badge = document.getElementById(cfg.badgeId);
    if (!badge) return;
    badge.textContent = isEnabled ? cfg.activeText : cfg.disabledText;
    badge.className = `badge ${isEnabled ? cfg.activeClass : cfg.disabledClass}`;
    if (!isEnabled) {
      badge.style.background = 'rgba(239, 68, 68, 0.15)';
      badge.style.color = '#ef4444';
    } else {
      badge.style.background = 'rgba(16, 185, 129, 0.15)';
      badge.style.color = 'var(--status-working)';
    }
  }

  function applyFeatureVisibility() {
    const leavesOn = store.isFeatureEnabled('leaveCreditsEnabled');
    const otOn = store.isFeatureEnabled('overtimeFilingEnabled');
    const utOn = store.isFeatureEnabled('undertimeFilingEnabled');
    const coaOn = store.isFeatureEnabled('coaFilingEnabled');
    const schedOn = store.isFeatureEnabled('scheduleNoticeEnabled');
    const forexOn = store.isFeatureEnabled('forexTickerEnabled');
    const holidaysOn = store.isFeatureEnabled('holidaysCalendarEnabled');

    // 1. My Stuff Card: Leave Credits vs No Work No Pay Policy Card
    const leaveCreditsWrapper = document.getElementById('mystuff-leave-credits-wrapper');
    const noWorkNoPayWrapper = document.getElementById('mystuff-nowork-nopay-wrapper');
    if (leaveCreditsWrapper) leaveCreditsWrapper.style.display = leavesOn ? 'block' : 'none';
    if (noWorkNoPayWrapper) noWorkNoPayWrapper.style.display = leavesOn ? 'none' : 'block';

    // 2. Tab 3: Paid Leave stats vs No Work No Pay policy cards
    const paidGrid = document.getElementById('leaves-stat-grid-paid');
    const noworkGrid = document.getElementById('leaves-stat-grid-nowork');
    if (paidGrid) paidGrid.style.display = leavesOn ? 'grid' : 'none';
    if (noworkGrid) noworkGrid.style.display = leavesOn ? 'none' : 'grid';

    // 3. Apply Dropdown Items in DTR Card 3
    const applyItemLeave = document.getElementById('apply-item-leave');
    const applyItemOt = document.getElementById('apply-item-overtime');
    const applyItemUt = document.getElementById('apply-item-undertime');
    const applyItemSched = document.getElementById('apply-item-schedule');
    const applyItemCoa = document.getElementById('apply-item-coa');

    if (applyItemLeave) applyItemLeave.style.display = leavesOn ? 'flex' : 'none';
    if (applyItemOt) applyItemOt.style.display = otOn ? 'flex' : 'none';
    if (applyItemUt) applyItemUt.style.display = utOn ? 'flex' : 'none';
    if (applyItemSched) applyItemSched.style.display = schedOn ? 'flex' : 'none';
    if (applyItemCoa) applyItemCoa.style.display = coaOn ? 'flex' : 'none';

    // 4. File Request Modal Options
    const reqOptionLeave = document.getElementById('req-option-leave');
    const reqOptionCoa = document.getElementById('req-option-coa');
    const reqOptionOt = document.getElementById('req-option-overtime');
    if (reqOptionLeave) reqOptionLeave.style.display = leavesOn ? 'block' : 'none';
    if (reqOptionCoa) reqOptionCoa.style.display = coaOn ? 'block' : 'none';
    if (reqOptionOt) reqOptionOt.style.display = otOn ? 'block' : 'none';

    // 5. Forex Ticker Bar in Tab 4
    const exchangeTickerCard = document.querySelector('.exchange-ticker-card');
    if (exchangeTickerCard) {
      exchangeTickerCard.style.display = forexOn ? 'flex' : 'none';
    }

    // 6. Holidays Calendar Container
    const holidaysCard = document.getElementById('holidays-grid')?.closest('.glass-card');
    if (holidaysCard) {
      holidaysCard.style.display = holidaysOn ? 'block' : 'none';
    }

    // 7. Edit Developer Modal Leave Inputs
    const editDevLeavesGroup = document.getElementById('edit-dev-leaves-group');
    const editDevNoWorkBadge = document.getElementById('edit-dev-nowork-badge');
    if (editDevLeavesGroup) editDevLeavesGroup.style.display = leavesOn ? 'flex' : 'none';
    if (editDevNoWorkBadge) editDevNoWorkBadge.style.display = leavesOn ? 'none' : 'block';
  }

  // ==========================================
  // GPS & Geofencing Settings Handlers
  // ==========================================
  function renderGpsSettings() {
    const gps = store.getGpsSettings();
    const nameEl = document.getElementById('setting-gps-office-name');
    const latEl = document.getElementById('setting-gps-latitude');
    const lngEl = document.getElementById('setting-gps-longitude');
    const radiusSlider = document.getElementById('setting-gps-radius-slider');
    const radiusNumber = document.getElementById('setting-gps-radius');
    const strictEl = document.getElementById('setting-gps-strict');
    const wfhAnywhereEl = document.getElementById('setting-gps-wfh-anywhere');

    if (nameEl) nameEl.value = gps.officeName || 'Diverse Ideas Office (Zamuco, Kauswagan, CDO)';
    if (latEl) latEl.value = (gps.latitude !== undefined ? gps.latitude : 8.497211).toFixed(6);
    if (lngEl) lngEl.value = (gps.longitude !== undefined ? gps.longitude : 124.625679).toFixed(6);
    if (radiusSlider) radiusSlider.value = gps.radiusMeters || 750;
    if (radiusNumber) radiusNumber.value = gps.radiusMeters || 750;
    if (strictEl) strictEl.checked = gps.strictGeofence === true;
    if (wfhAnywhereEl) wfhAnywhereEl.checked = gps.allowWfhAnywhere !== false;
  }

  // Radius slider and number synchronization
  const radiusSlider = document.getElementById('setting-gps-radius-slider');
  const radiusNumber = document.getElementById('setting-gps-radius');
  if (radiusSlider && radiusNumber) {
    radiusSlider.addEventListener('input', () => {
      radiusNumber.value = radiusSlider.value;
    });
    radiusNumber.addEventListener('input', () => {
      radiusSlider.value = radiusNumber.value;
    });
  }

  // GPS Presets Dropdown
  const gpsPresetSelect = document.getElementById('setting-gps-preset');
  if (gpsPresetSelect) {
    gpsPresetSelect.addEventListener('change', () => {
      const val = gpsPresetSelect.value;
      const latEl = document.getElementById('setting-gps-latitude');
      const lngEl = document.getElementById('setting-gps-longitude');
      const nameEl = document.getElementById('setting-gps-office-name');

      if (val === 'cdo') {
        if (latEl) latEl.value = '8.497211';
        if (lngEl) lngEl.value = '124.625679';
        if (nameEl) nameEl.value = 'Diverse Ideas Office (Zamuco, Kauswagan, CDO)';
      } else if (val === 'frankfurt') {
        if (latEl) latEl.value = '50.110924';
        if (lngEl) lngEl.value = '8.682127';
        if (nameEl) nameEl.value = 'Diverse Ideas GMBH (Frankfurt HQ)';
      } else if (val === 'manila') {
        if (latEl) latEl.value = '14.554729';
        if (lngEl) lngEl.value = '121.024445';
        if (nameEl) nameEl.value = 'Diverse Ideas (BGC Manila Tech Center)';
      }
    });
  }

  // 🎯 "Capture My Current GPS As Office Location" button
  const btnCaptureOfficeGps = document.getElementById('btn-capture-office-gps');
  if (btnCaptureOfficeGps) {
    btnCaptureOfficeGps.addEventListener('click', async () => {
      const origText = btnCaptureOfficeGps.innerHTML;
      btnCaptureOfficeGps.disabled = true;
      btnCaptureOfficeGps.innerHTML = `📡 Detecting Coordinates...`;

      try {
        const coords = await getCurrentDeviceGPS({ enableHighAccuracy: true, timeout: 10000 });
        const latEl = document.getElementById('setting-gps-latitude');
        const lngEl = document.getElementById('setting-gps-longitude');
        if (latEl) latEl.value = coords.latitude.toFixed(6);
        if (lngEl) lngEl.value = coords.longitude.toFixed(6);
        if (gpsPresetSelect) gpsPresetSelect.value = 'custom';
        showToast(`📍 Locked current GPS: ${coords.latitude.toFixed(6)}, ${coords.longitude.toFixed(6)} (±${coords.accuracy}m). Click "Save GPS Policy" to apply!`, 'success');
      } catch (err) {
        alert(`❌ Could not get GPS location:\n\n${err.message}`);
      } finally {
        btnCaptureOfficeGps.disabled = false;
        btnCaptureOfficeGps.innerHTML = origText;
      }
    });
  }

  // Live Geofence Tester widget
  const btnTestGeofence = document.getElementById('btn-test-geofence');
  const geofenceTestResult = document.getElementById('geofence-test-result');
  if (btnTestGeofence) {
    btnTestGeofence.addEventListener('click', async () => {
      const origText = btnTestGeofence.innerHTML;
      btnTestGeofence.disabled = true;
      btnTestGeofence.innerHTML = `⏳ Testing GPS...`;

      const officeLat = parseFloat(document.getElementById('setting-gps-latitude').value);
      const officeLng = parseFloat(document.getElementById('setting-gps-longitude').value);
      const radius = parseFloat(document.getElementById('setting-gps-radius').value) || 250;
      const officeName = document.getElementById('setting-gps-office-name').value || 'Office';

      try {
        const coords = await getCurrentDeviceGPS({ enableHighAccuracy: true, timeout: 10000 });
        const distance = store.calculateDistance(coords.latitude, coords.longitude, officeLat, officeLng);
        const isWithin = distance <= radius;

        if (geofenceTestResult) {
          geofenceTestResult.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px; width: 100%; justify-content: space-between; flex-wrap: wrap;">
              <div>
                <strong style="color: ${isWithin ? 'var(--status-working)' : '#ef4444'}; font-size: 0.95rem;">
                  ${isWithin ? '🟢 PASS: Within Office Geofence' : '⛔ OUTSIDE: Beyond Office Geofence'}
                </strong>
                <div style="font-size: 0.78rem; color: var(--text-secondary); margin-top: 3px;">
                  Your Location: ${coords.latitude.toFixed(6)}, ${coords.longitude.toFixed(6)} (Accuracy: ±${coords.accuracy}m)
                </div>
                <div style="font-size: 0.78rem; color: var(--text-secondary);">
                  Office (${officeName}): ${officeLat.toFixed(6)}, ${officeLng.toFixed(6)} • Allowed Radius: ${radius}m
                </div>
              </div>
              <div style="text-align: right;">
                <span class="badge ${isWithin ? 'badge-working' : 'badge-offline'}" style="font-size: 0.85rem; padding: 6px 12px; background: ${isWithin ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}; color: ${isWithin ? 'var(--status-working)' : '#ef4444'};">
                  Distance: ${distance} meters
                </span>
              </div>
            </div>
          `;
        }
      } catch (err) {
        if (geofenceTestResult) {
          geofenceTestResult.innerHTML = `<span style="color: #ef4444;">⚠️ Test Failed: ${err.message}</span>`;
        }
      } finally {
        btnTestGeofence.disabled = false;
        btnTestGeofence.innerHTML = origText;
      }
    });
  }

  // Save GPS Settings Form
  const formSettingsGps = document.getElementById('form-settings-gps');
  if (formSettingsGps) {
    formSettingsGps.addEventListener('submit', (e) => {
      e.preventDefault();
      const officeName = document.getElementById('setting-gps-office-name').value.trim();
      const latitude = parseFloat(document.getElementById('setting-gps-latitude').value);
      const longitude = parseFloat(document.getElementById('setting-gps-longitude').value);
      const radiusMeters = parseInt(document.getElementById('setting-gps-radius').value) || 250;
      const strictGeofence = document.getElementById('setting-gps-strict').checked;
      const allowWfhAnywhere = document.getElementById('setting-gps-wfh-anywhere').checked;

      store.updateGpsSettings({
        enabled: true,
        officeName,
        latitude,
        longitude,
        radiusMeters,
        strictGeofence,
        allowWfhAnywhere
      });

      showToast(`📍 Office GPS Geofence saved (${officeName}, Radius: ${radiusMeters}m)!`, 'success');
      renderAll();
    });
  }

  // Edit Developer Modal Handler (Admin)
  const modalEditDev = document.getElementById('modal-edit-dev');
  const formEditDev = document.getElementById('form-edit-dev');
  const btnCloseEditDev = document.getElementById('btn-close-edit-dev');
  const btnCancelEditDev = document.getElementById('btn-cancel-edit-dev');

  window.editDeveloperModal = function(devId) {
    const dev = store.getDeveloperById(devId);
    if (!dev) return;

    document.getElementById('edit-dev-id').value = dev.id;
    document.getElementById('edit-dev-name').value = dev.name;
    document.getElementById('edit-dev-role').value = dev.role;
    document.getElementById('edit-dev-email').value = dev.email || '';
    document.getElementById('edit-dev-currency').value = dev.currencySymbol || '$';
    document.getElementById('edit-dev-rate').value = dev.hourlyRate;
    document.getElementById('edit-dev-pin').value = dev.pin || '1234';
    
    const credits = dev.leaveCredits || { vacation: 12, sick: 10, emergency: 5 };
    document.getElementById('edit-dev-vl').value = credits.vacation;
    document.getElementById('edit-dev-sl').value = credits.sick;
    document.getElementById('edit-dev-el').value = credits.emergency;

    const isLeaveEnabled = store.isFeatureEnabled('leaveCreditsEnabled');
    const editDevLeavesGroup = document.getElementById('edit-dev-leaves-group');
    const editDevNoWorkBadge = document.getElementById('edit-dev-nowork-badge');
    if (editDevLeavesGroup) editDevLeavesGroup.style.display = isLeaveEnabled ? 'flex' : 'none';
    if (editDevNoWorkBadge) editDevNoWorkBadge.style.display = isLeaveEnabled ? 'none' : 'block';

    modalEditDev.classList.add('active');
  };

  [btnCloseEditDev, btnCancelEditDev].forEach(b => b.addEventListener('click', () => {
    modalEditDev.classList.remove('active');
  }));

  formEditDev.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-dev-id').value;
    const name = document.getElementById('edit-dev-name').value.trim();
    const role = document.getElementById('edit-dev-role').value.trim();
    const email = document.getElementById('edit-dev-email').value.trim();
    const currencySymbol = document.getElementById('edit-dev-currency').value;
    const hourlyRate = parseFloat(document.getElementById('edit-dev-rate').value) || 0;
    const pin = document.getElementById('edit-dev-pin').value.trim();
    const vacation = parseInt(document.getElementById('edit-dev-vl').value) || 0;
    const sick = parseInt(document.getElementById('edit-dev-sl').value) || 0;
    const emergency = parseInt(document.getElementById('edit-dev-el').value) || 0;

    if (!/^\d{4}$/.test(pin)) {
      alert('❌ PIN must be exactly 4 numeric digits.');
      document.getElementById('edit-dev-pin').focus();
      return;
    }

    if (store.isAdminPin(pin)) {
      alert('❌ Staff PIN cannot be the same as the Admin Master PIN (1410 / 0104).');
      document.getElementById('edit-dev-pin').focus();
      return;
    }

    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) || 'DV';

    store.updateDeveloper(id, {
      name,
      role,
      email,
      initials,
      currencySymbol,
      hourlyRate,
      pin,
      leaveCredits: { vacation, sick, emergency }
    });

    showToast(`Updated employee profile for ${name}!`, 'success');
    modalEditDev.classList.remove('active');
    renderAll();
  });

  window.deleteDeveloperConfirm = function(devId) {
    const dev = store.getDeveloperById(devId);
    if (confirm(`Are you sure you want to remove ${dev.name} from the team?`)) {
      store.deleteDeveloper(devId);
      showToast(`${dev.name} removed from team roster`, 'info');
      renderSettings();
    }
  };

  btnExportBackup.addEventListener('click', () => {
    exporter.exportJSONBackup();
    showToast('Database backup downloaded', 'success');
  });

  btnTriggerImport.addEventListener('click', () => {
    fileImportInput.click();
  });

  fileImportInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const success = store.importBackupJSON(evt.target.result);
      if (success) {
        showToast('Database successfully restored from backup!', 'success');
        renderAll();
      } else {
        alert('Failed to import backup. Invalid JSON schema.');
      }
    };
    reader.readAsText(file);
  });

  btnResetData.addEventListener('click', () => {
    if (confirm('Reset database back to initial default demo data?')) {
      store.resetToDefault();
      showToast('Database reset to defaults', 'info');
      renderAll();
    }
  });

  // Modals handling
  const modalAddDev = document.getElementById('modal-add-dev');
  const formAddDev = document.getElementById('form-add-dev');
  const btnCloseAddDev = document.getElementById('btn-close-add-dev');
  const btnCancelAddDev = document.getElementById('btn-cancel-add-dev');

  btnOpenAddDev.addEventListener('click', () => modalAddDev.classList.add('active'));
  [btnCloseAddDev, btnCancelAddDev].forEach(b => b.addEventListener('click', () => modalAddDev.classList.remove('active')));

  formAddDev.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('dev-name-input').value.trim();
    const role = document.getElementById('dev-role-input').value.trim();
    const hourlyRate = parseFloat(document.getElementById('dev-rate-input').value) || 25;
    const currencySymbol = document.getElementById('dev-currency-input').value;
    const email = document.getElementById('dev-email-input').value.trim();

    const dev = store.addDeveloper({ name, role, hourlyRate, currencySymbol, email });
    showToast(`Added ${name} (Default PIN: ${dev.pin})`, 'success');
    modalAddDev.classList.remove('active');
    formAddDev.reset();
    renderAll();
  });

  // ==========================================
  // Edit / Adjust Time IN Modal (For Today or Active Shift)
  // ==========================================
  const btnEditActiveTimein = document.getElementById('btn-edit-active-timein');
  const modalEditTimein = document.getElementById('modal-edit-timein');
  const formEditTimein = document.getElementById('form-edit-timein');
  const btnCloseEditTimein = document.getElementById('btn-close-edit-timein');
  const btnCancelEditTimein = document.getElementById('btn-cancel-edit-timein');
  const editTimeinDevSelect = document.getElementById('edit-timein-dev-select');
  const editTimeinDevSubtitle = document.getElementById('edit-timein-dev-subtitle');
  const editTimeinDate = document.getElementById('edit-timein-date');
  const editTimeinTime = document.getElementById('edit-timein-time');
  const editTimeinLocation = document.getElementById('edit-timein-location');
  const editTimeinProject = document.getElementById('edit-timein-project');
  const editTimeinNotes = document.getElementById('edit-timein-notes');
  const groupEditTimeinDev = document.getElementById('group-edit-timein-dev');

  if (btnEditActiveTimein) {
    btnEditActiveTimein.addEventListener('click', () => {
      const activeDev = store.getActiveDeveloper();
      if (!activeDev) return;

      // Populate dev select
      if (editTimeinDevSelect) {
        editTimeinDevSelect.innerHTML = '';
        const devList = store.isAdmin() ? store.getState().developers : [activeDev];
        devList.forEach(d => {
          const opt = document.createElement('option');
          opt.value = d.id;
          opt.textContent = `${d.name} (${d.role})`;
          if (d.id === activeDev.id) opt.selected = true;
          editTimeinDevSelect.appendChild(opt);
        });
      }

      if (groupEditTimeinDev) {
        groupEditTimeinDev.style.display = store.isAdmin() ? 'block' : 'none';
      }

      if (editTimeinDevSubtitle) {
        editTimeinDevSubtitle.textContent = `Adjusting start time for ${activeDev.name}`;
      }

      // Populate projects
      if (editTimeinProject) {
        const selectedProj = (activeDev.activeSession && activeDev.activeSession.projectId) || 'proj-1';
        populateProjectSelect(editTimeinProject, selectedProj, true);
        attachProjectAddListener(editTimeinProject);
      }

      const todayStr = store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
      if (editTimeinDate) editTimeinDate.value = todayStr;

      // Default time: if active session exists, use its time, otherwise 09:00
      if (activeDev.activeSession && activeDev.activeSession.startTime) {
        const d = new Date(activeDev.activeSession.startTime);
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        if (editTimeinTime) editTimeinTime.value = `${hh}:${mm}`;
        if (editTimeinLocation && activeDev.activeSession.workLocation) {
          editTimeinLocation.value = activeDev.activeSession.workLocation;
        }
        if (editTimeinProject && activeDev.activeSession.projectId) {
          editTimeinProject.value = activeDev.activeSession.projectId;
        }
        if (editTimeinNotes && activeDev.activeSession.taskNote) {
          editTimeinNotes.value = activeDev.activeSession.taskNote;
        }
      } else {
        if (editTimeinTime) editTimeinTime.value = '09:00';
      }

      if (modalEditTimein) modalEditTimein.classList.add('active');
    });
  }

  [btnCloseEditTimein, btnCancelEditTimein].forEach(b => {
    if (b) b.addEventListener('click', () => modalEditTimein.classList.remove('active'));
  });

  if (formEditTimein) {
    formEditTimein.addEventListener('submit', (e) => {
      e.preventDefault();
      const devId = editTimeinDevSelect ? editTimeinDevSelect.value : store.getActiveDeveloper().id;
      const dev = store.getDeveloperById(devId);
      if (!dev) return;

      const dateVal = editTimeinDate && editTimeinDate.value ? editTimeinDate.value : (store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`);
      const timeVal = editTimeinTime ? editTimeinTime.value : '09:00';
      const locVal = editTimeinLocation ? editTimeinLocation.value : 'onsite';
      const projId = editTimeinProject ? editTimeinProject.value : 'proj-1';
      const notesVal = editTimeinNotes ? editTimeinNotes.value.trim() || 'Manual Time IN adjustment' : 'Manual Time IN adjustment';

      // Construct complete ISO string
      const [hh, mm] = timeVal.split(':');
      const startDateTime = new Date(`${dateVal}T${hh || '09'}:${mm || '00'}:00`);
      const startISO = startDateTime.toISOString();

      if (dev.status === 'working' || dev.status === 'break') {
        // Developer is currently clocked in -> adjust active session start time
        attendance.adjustActiveStartTime(dev.id, startISO);
        attendance.updateSessionContext(dev.id, projId, notesVal, locVal);
        showToast(`✅ Updated today's Time IN to ${timeVal} for ${dev.name}!`, 'success');
      } else {
        // Developer is offline -> start clock-in with this custom start time
        attendance.clockIn(dev.id, projId, notesVal, locVal, null, startISO);
        showToast(`✅ Clocked IN starting at ${timeVal} (${locVal.toUpperCase()}) for ${dev.name}!`, 'success');
      }

      if (modalEditTimein) modalEditTimein.classList.remove('active');
      renderAll();
      renderPaydayWidgets();
    });
  }

  // ==========================================
  // Edit / Adjust Time OUT Modal (For Today / Accidental Timeout)
  // ==========================================
  const btnEditActiveTimeout = document.getElementById('btn-edit-active-timeout');
  const modalEditTimeout = document.getElementById('modal-edit-timeout');
  const formEditTimeout = document.getElementById('form-edit-timeout');
  const btnCloseEditTimeout = document.getElementById('btn-close-edit-timeout');
  const btnCancelEditTimeout = document.getElementById('btn-cancel-edit-timeout');
  const btnReopenShiftTimeout = document.getElementById('btn-reopen-shift-timeout');
  const editTimeoutDevSelect = document.getElementById('edit-timeout-dev-select');
  const editTimeoutDevSubtitle = document.getElementById('edit-timeout-dev-subtitle');
  const editTimeoutDate = document.getElementById('edit-timeout-date');
  const editTimeoutStartTime = document.getElementById('edit-timeout-start-time');
  const editTimeoutTime = document.getElementById('edit-timeout-time');
  const editTimeoutBreak = document.getElementById('edit-timeout-break');
  const editTimeoutLocation = document.getElementById('edit-timeout-location');
  const editTimeoutProject = document.getElementById('edit-timeout-project');
  const editTimeoutNotes = document.getElementById('edit-timeout-notes');
  const groupEditTimeoutDev = document.getElementById('group-edit-timeout-dev');
  let currentEditingTodayRecId = null;

  function populateEditTimeoutModal(devId = null) {
    const activeDev = devId ? store.getDeveloperById(devId) : store.getActiveDeveloper();
    if (!activeDev) return;

    const todayStr = store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
    if (editTimeoutDate) editTimeoutDate.value = todayStr;

    // Find today's completed records for this dev
    const todayRecords = (store.getState().attendanceRecords || []).filter(r => r.developerId === activeDev.id && r.date === todayStr);
    const latestRec = todayRecords.length > 0 ? todayRecords[todayRecords.length - 1] : null;

    if (editTimeoutDevSelect) {
      editTimeoutDevSelect.innerHTML = '';
      const devList = store.isAdmin() ? store.getState().developers : [activeDev];
      devList.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d.id;
        opt.textContent = `${d.name} (${d.role})`;
        if (d.id === activeDev.id) opt.selected = true;
        editTimeoutDevSelect.appendChild(opt);
      });
    }

    if (groupEditTimeoutDev) {
      groupEditTimeoutDev.style.display = store.isAdmin() ? 'block' : 'none';
    }

    if (editTimeoutDevSubtitle) {
      editTimeoutDevSubtitle.textContent = `Adjusting punch-out time for ${activeDev.name}`;
    }

    // Populate projects
    if (editTimeoutProject) {
      const selectedProj = (latestRec && latestRec.projectId) || (activeDev.activeSession && activeDev.activeSession.projectId) || 'proj-1';
      populateProjectSelect(editTimeoutProject, selectedProj, true);
      attachProjectAddListener(editTimeoutProject);
    }

    if (latestRec) {
      currentEditingTodayRecId = latestRec.id;
      if (editTimeoutStartTime && latestRec.startTime) {
        const s = new Date(latestRec.startTime);
        editTimeoutStartTime.value = `${String(s.getHours()).padStart(2, '0')}:${String(s.getMinutes()).padStart(2, '0')}`;
      }
      if (editTimeoutTime && latestRec.endTime) {
        const e = new Date(latestRec.endTime);
        editTimeoutTime.value = `${String(e.getHours()).padStart(2, '0')}:${String(e.getMinutes()).padStart(2, '0')}`;
      }
      if (editTimeoutBreak) editTimeoutBreak.value = latestRec.breakDurationMinutes || 0;
      if (editTimeoutLocation) editTimeoutLocation.value = latestRec.workLocation || 'onsite';
      if (editTimeoutProject) editTimeoutProject.value = latestRec.projectId || 'proj-1';
      if (editTimeoutNotes) editTimeoutNotes.value = latestRec.taskNote || 'Accidental timeout adjustment';
      if (btnReopenShiftTimeout) btnReopenShiftTimeout.style.display = 'inline-block';
    } else if (activeDev.activeSession) {
      currentEditingTodayRecId = null;
      if (editTimeoutStartTime && activeDev.activeSession.startTime) {
        const s = new Date(activeDev.activeSession.startTime);
        editTimeoutStartTime.value = `${String(s.getHours()).padStart(2, '0')}:${String(s.getMinutes()).padStart(2, '0')}`;
      }
      const now = new Date();
      if (editTimeoutTime) editTimeoutTime.value = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const totalBreakMins = Math.round((activeDev.activeSession.breaks || []).reduce((acc, b) => acc + (b.durationMs || 0), 0) / 60000);
      if (editTimeoutBreak) editTimeoutBreak.value = totalBreakMins || 0;
      if (editTimeoutLocation) editTimeoutLocation.value = activeDev.activeSession.workLocation || 'onsite';
      if (editTimeoutProject) editTimeoutProject.value = activeDev.activeSession.projectId || 'proj-1';
      if (editTimeoutNotes) editTimeoutNotes.value = activeDev.activeSession.taskNote || 'Work session';
      if (btnReopenShiftTimeout) btnReopenShiftTimeout.style.display = 'none';
    } else {
      currentEditingTodayRecId = null;
      if (editTimeoutStartTime) editTimeoutStartTime.value = '09:00';
      const now = new Date();
      if (editTimeoutTime) editTimeoutTime.value = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      if (editTimeoutBreak) editTimeoutBreak.value = 0;
      if (editTimeoutLocation) editTimeoutLocation.value = 'onsite';
      if (btnReopenShiftTimeout) btnReopenShiftTimeout.style.display = 'none';
    }
  }

  if (btnEditActiveTimeout) {
    btnEditActiveTimeout.addEventListener('click', () => {
      populateEditTimeoutModal();
      if (modalEditTimeout) modalEditTimeout.classList.add('active');
    });
  }

  if (editTimeoutDevSelect) {
    editTimeoutDevSelect.addEventListener('change', () => {
      populateEditTimeoutModal(editTimeoutDevSelect.value);
    });
  }

  [btnCloseEditTimeout, btnCancelEditTimeout].forEach(b => {
    if (b) b.addEventListener('click', () => modalEditTimeout.classList.remove('active'));
  });

  if (btnReopenShiftTimeout) {
    btnReopenShiftTimeout.addEventListener('click', () => {
      const devId = editTimeoutDevSelect ? editTimeoutDevSelect.value : store.getActiveDeveloper().id;
      const dev = store.getDeveloperById(devId);
      if (!dev) return;

      if (confirm(`Undo accidental Time OUT and resume active shift for ${dev.name}?`)) {
        const success = attendance.reopenShift(dev.id, currentEditingTodayRecId);
        if (success) {
          showToast(`✅ Shift reopened for ${dev.name}! Active clock-in resumed.`, 'success');
          if (modalEditTimeout) modalEditTimeout.classList.remove('active');
          renderAll();
          renderPaydayWidgets();
        } else {
          showToast('Could not find completed shift record to reopen.', 'warning');
        }
      }
    });
  }

  if (formEditTimeout) {
    formEditTimeout.addEventListener('submit', (e) => {
      e.preventDefault();
      const devId = editTimeoutDevSelect ? editTimeoutDevSelect.value : store.getActiveDeveloper().id;
      const dev = store.getDeveloperById(devId);
      if (!dev) return;

      const dateVal = editTimeoutDate && editTimeoutDate.value ? editTimeoutDate.value : (store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`);
      const startTimeVal = editTimeoutStartTime ? editTimeoutStartTime.value : '09:00';
      const endTimeVal = editTimeoutTime ? editTimeoutTime.value : '17:00';
      const breakMins = parseInt(editTimeoutBreak ? editTimeoutBreak.value : 0) || 0;
      const locVal = editTimeoutLocation ? editTimeoutLocation.value : 'onsite';
      const projId = editTimeoutProject ? editTimeoutProject.value : 'proj-1';
      const notesVal = editTimeoutNotes ? editTimeoutNotes.value.trim() || 'Manual Time OUT adjustment' : 'Manual Time OUT adjustment';

      const [sh, sm] = startTimeVal.split(':');
      const [eh, em] = endTimeVal.split(':');
      const startDateTime = new Date(`${dateVal}T${sh || '09'}:${sm || '00'}:00`);
      const endDateTime = new Date(`${dateVal}T${eh || '17'}:${em || '00'}:00`);

      if (currentEditingTodayRecId) {
        // Update the existing completed shift record for today
        const updated = store.updateAttendanceRecord(currentEditingTodayRecId, {
          date: dateVal,
          startTime: startDateTime.toISOString(),
          endTime: endDateTime.toISOString(),
          breakDurationMinutes: breakMins,
          workLocation: locVal,
          projectId: projId,
          taskNote: notesVal
        });
        if (updated) {
          showToast(`✅ Updated today's Time OUT to ${endTimeVal} for ${dev.name}! (${(updated.workedMinutes / 60).toFixed(2)} hrs logged)`, 'success');
        }
      } else if (dev.status === 'working' || dev.status === 'break') {
        // Clock out active dev with custom end time
        const rendered = store.calculateShiftRenderedTime({
          startTime: startDateTime.toISOString(),
          endTime: endDateTime.toISOString(),
          breakDurationMinutes: breakMins,
          developerId: dev.id,
          date: dateVal,
          workLocation: locVal
        });

        const record = {
          id: 'rec-' + dev.id + '-' + Date.now(),
          developerId: dev.id,
          date: dateVal,
          startTime: startDateTime.toISOString(),
          endTime: endDateTime.toISOString(),
          breakDurationMinutes: rendered.breakMinutes,
          workedMinutes: rendered.workedMinutes,
          hourlyRate: rendered.hourlyRate,
          currencySymbol: dev.currencySymbol || '$',
          totalEarnings: rendered.totalEarnings,
          projectId: projId,
          workLocation: locVal,
          taskNote: notesVal,
          gps: dev.activeSession ? dev.activeSession.gps : null
        };

        dev.status = 'offline';
        dev.activeSession = null;
        store.addAttendanceRecord(record);
        showToast(`✅ Shift finalized with Time OUT at ${endTimeVal} for ${dev.name}!`, 'success');
      } else {
        // Create manual completed shift record for today
        const rendered = store.calculateShiftRenderedTime({
          startTime: startDateTime.toISOString(),
          endTime: endDateTime.toISOString(),
          breakDurationMinutes: breakMins,
          developerId: dev.id,
          date: dateVal,
          workLocation: locVal
        });

        const record = {
          id: 'rec-' + dev.id + '-' + Date.now(),
          developerId: dev.id,
          date: dateVal,
          startTime: startDateTime.toISOString(),
          endTime: endDateTime.toISOString(),
          breakDurationMinutes: rendered.breakMinutes,
          workedMinutes: rendered.workedMinutes,
          hourlyRate: rendered.hourlyRate,
          currencySymbol: dev.currencySymbol || '$',
          totalEarnings: rendered.totalEarnings,
          projectId: projId,
          workLocation: locVal,
          taskNote: notesVal
        };

        store.addAttendanceRecord(record);
        showToast(`✅ Saved Time OUT record for ${dev.name}!`, 'success');
      }

      if (modalEditTimeout) modalEditTimeout.classList.remove('active');
      renderAll();
      renderPaydayWidgets();
    });
  }

  // ==========================================
  // Edit Completed Attendance Record Modal
  // ==========================================
  const modalEditRecord = document.getElementById('modal-edit-record');
  const formEditRecord = document.getElementById('form-edit-record');
  const btnCloseEditRecord = document.getElementById('btn-close-edit-record');
  const btnCancelEditRecord = document.getElementById('btn-cancel-edit-record');
  const btnReopenShiftRecord = document.getElementById('btn-reopen-shift-record');
  const editRecordId = document.getElementById('edit-record-id');
  const editRecordDevId = document.getElementById('edit-record-dev-id');
  const editRecordDevName = document.getElementById('edit-record-dev-name');
  const editRecordDate = document.getElementById('edit-record-date');
  const editRecordStartTime = document.getElementById('edit-record-start-time');
  const editRecordEndTime = document.getElementById('edit-record-end-time');
  const editRecordBreak = document.getElementById('edit-record-break');
  const editRecordLocation = document.getElementById('edit-record-location');
  const editRecordProject = document.getElementById('edit-record-project');
  const editRecordNotes = document.getElementById('edit-record-notes');

  window.openEditRecordModal = function(recordId) {
    const rec = store.getAttendanceRecordById(recordId);
    if (!rec) {
      alert('Record not found.');
      return;
    }

    const dev = store.getDeveloperById(rec.developerId) || { name: 'Unknown Dev' };

    if (editRecordId) editRecordId.value = rec.id;
    if (editRecordDevId) editRecordDevId.value = rec.developerId;
    if (editRecordDevName) editRecordDevName.value = dev.name;
    if (editRecordDate) editRecordDate.value = rec.date;

    // Time IN (Start)
    if (rec.startTime) {
      const s = new Date(rec.startTime);
      const sh = String(s.getHours()).padStart(2, '0');
      const sm = String(s.getMinutes()).padStart(2, '0');
      if (editRecordStartTime) editRecordStartTime.value = `${sh}:${sm}`;
    } else {
      if (editRecordStartTime) editRecordStartTime.value = '09:00';
    }

    // Time OUT (End)
    if (rec.endTime) {
      const e = new Date(rec.endTime);
      const eh = String(e.getHours()).padStart(2, '0');
      const em = String(e.getMinutes()).padStart(2, '0');
      if (editRecordEndTime) editRecordEndTime.value = `${eh}:${em}`;
    } else {
      if (editRecordEndTime) editRecordEndTime.value = '17:00';
    }

    if (editRecordBreak) editRecordBreak.value = rec.breakDurationMinutes || 0;
    if (editRecordLocation) editRecordLocation.value = rec.workLocation || 'onsite';

    // Populate projects
    if (editRecordProject) {
      populateProjectSelect(editRecordProject, rec.projectId, true);
      attachProjectAddListener(editRecordProject);
    }

    if (editRecordNotes) editRecordNotes.value = rec.taskNote || '';

    // If record is from today and dev is offline, allow reopening shift
    const todayStr = store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
    if (btnReopenShiftRecord) {
      btnReopenShiftRecord.style.display = (rec.date === todayStr && dev.status === 'offline') ? 'inline-block' : 'none';
    }

    if (modalEditRecord) modalEditRecord.classList.add('active');
  };

  [btnCloseEditRecord, btnCancelEditRecord].forEach(b => {
    if (b) b.addEventListener('click', () => modalEditRecord.classList.remove('active'));
  });

  if (btnReopenShiftRecord) {
    btnReopenShiftRecord.addEventListener('click', () => {
      const recId = editRecordId.value;
      const rec = store.getAttendanceRecordById(recId);
      if (!rec) return;
      const dev = store.getDeveloperById(rec.developerId);
      if (confirm(`Undo timeout and resume active shift for ${dev ? dev.name : 'developer'}?`)) {
        const success = attendance.reopenShift(rec.developerId, rec.id);
        if (success) {
          showToast(`✅ Shift reopened! ${dev ? dev.name : 'Developer'} is now active.`, 'success');
          modalEditRecord.classList.remove('active');
          renderAll();
        }
      }
    });
  }

  if (formEditRecord) {
    formEditRecord.addEventListener('submit', (e) => {
      e.preventDefault();
      const recId = editRecordId.value;
      const recDate = editRecordDate.value;
      const startTimeVal = editRecordStartTime.value || '09:00';
      const endTimeVal = editRecordEndTime.value || '17:00';
      const breakMins = parseInt(editRecordBreak.value) || 0;
      const location = editRecordLocation.value || 'onsite';
      const projId = editRecordProject.value || 'proj-1';
      const notes = editRecordNotes.value.trim();

      const [sh, sm] = startTimeVal.split(':');
      const [eh, em] = endTimeVal.split(':');

      const startDateTime = new Date(`${recDate}T${sh || '09'}:${sm || '00'}:00`);
      const endDateTime = new Date(`${recDate}T${eh || '17'}:${em || '00'}:00`);

      const updated = store.updateAttendanceRecord(recId, {
        date: recDate,
        startTime: startDateTime.toISOString(),
        endTime: endDateTime.toISOString(),
        breakDurationMinutes: breakMins,
        workLocation: location,
        projectId: projId,
        taskNote: notes
      });

      if (updated) {
        showToast('✅ Timesheet record updated successfully!', 'success');
        modalEditRecord.classList.remove('active');
        renderAll();
      }
    });
  }

  // ==========================================
  // Manual Entry Modal
  // ==========================================
  const modalManualEntry = document.getElementById('modal-manual-entry');
  const formManualEntry = document.getElementById('form-manual-entry');
  const manualDevSelect = document.getElementById('manual-dev-select');
  const manualProjectSelect = document.getElementById('manual-project-select');
  const btnCloseManualEntry = document.getElementById('btn-close-manual-entry');
  const btnCancelManualEntry = document.getElementById('btn-cancel-manual-entry');
  const manualStartTimeInput = document.getElementById('manual-start-time-input');
  const manualEndTimeInput = document.getElementById('manual-end-time-input');
  const manualHoursInput = document.getElementById('manual-hours-input');
  const manualBreakInput = document.getElementById('manual-break-input');

  function calculateManualHours() {
    if (!manualStartTimeInput || !manualEndTimeInput || !manualHoursInput) return;
    const s = manualStartTimeInput.value;
    const e = manualEndTimeInput.value;
    const b = parseInt(manualBreakInput ? manualBreakInput.value : 0) || 0;
    if (s && e) {
      const [sh, sm] = s.split(':').map(Number);
      const [eh, em] = e.split(':').map(Number);
      let diffMins = (eh * 60 + em) - (sh * 60 + sm);
      if (diffMins < 0) diffMins += 24 * 60;
      const netMins = Math.max(0, diffMins - b);
      manualHoursInput.value = (netMins / 60).toFixed(2);
    }
  }

  if (manualStartTimeInput) manualStartTimeInput.addEventListener('change', calculateManualHours);
  if (manualEndTimeInput) manualEndTimeInput.addEventListener('change', calculateManualHours);
  if (manualBreakInput) manualBreakInput.addEventListener('input', calculateManualHours);

  function openManualEntryModal(targetDevId = null, targetDate = null) {
    if (!modalManualEntry || !manualDevSelect) return;
    manualDevSelect.innerHTML = '';
    const auth = store.getAuth();
    const activeDev = store.getActiveDeveloper();
    const devList = store.isAdmin() ? store.getState().developers : [(auth && auth.devId ? store.getDeveloperById(auth.devId) : activeDev)];

    devList.forEach(d => {
      if (!d) return;
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = `${d.name} (${d.role})`;
      if (targetDevId && d.id === targetDevId) opt.selected = true;
      else if (!targetDevId && activeDev && d.id === activeDev.id) opt.selected = true;
      manualDevSelect.appendChild(opt);
    });

    if (targetDevId) {
      manualDevSelect.value = targetDevId;
    } else if (activeDev) {
      manualDevSelect.value = activeDev.id;
    }

    if (manualProjectSelect) {
      populateProjectSelect(manualProjectSelect, 'proj-1', true);
      attachProjectAddListener(manualProjectSelect);
    }

    const todayStr = store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
    const defaultDate = targetDate || todayStr;
    const dateInput = document.getElementById('manual-date-input');
    if (dateInput) dateInput.value = defaultDate;
    if (manualStartTimeInput) manualStartTimeInput.value = '09:00';
    if (manualEndTimeInput) manualEndTimeInput.value = '17:00';
    if (manualBreakInput) manualBreakInput.value = '0';
    calculateManualHours();
    modalManualEntry.classList.add('active');
  }
  window.openManualEntryModal = openManualEntryModal;

  if (btnOpenManualEntry) {
    btnOpenManualEntry.addEventListener('click', () => openManualEntryModal());
  }

  const btnAddMissingLog = document.getElementById('btn-add-missing-log');
  if (btnAddMissingLog) {
    btnAddMissingLog.addEventListener('click', () => {
      const activeDev = store.getActiveDeveloper();
      const todayStr = store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
      openManualEntryModal(activeDev ? activeDev.id : null, todayStr);
    });
  }

  const btnQuickAddPastLog = document.getElementById('btn-quick-add-past-log');
  if (btnQuickAddPastLog) {
    btnQuickAddPastLog.addEventListener('click', () => {
      const activeDev = store.getActiveDeveloper();
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = store.getLocalDateStr ? store.getLocalDateStr(yesterday) : `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
      openManualEntryModal(activeDev ? activeDev.id : null, yesterdayStr);
    });
  }

  [btnCloseManualEntry, btnCancelManualEntry].forEach(b => b.addEventListener('click', () => modalManualEntry.classList.remove('active')));

  formManualEntry.addEventListener('submit', (e) => {
    e.preventDefault();
    const devId = manualDevSelect.value;
    const dev = store.getDeveloperById(devId) || store.getActiveDeveloper() || (store.getState().developers && store.getState().developers[0]);
    const projId = (manualProjectSelect && manualProjectSelect.value && manualProjectSelect.value !== '__add_new__') ? manualProjectSelect.value : 'proj-1';
    const location = (document.getElementById('manual-location-select') && document.getElementById('manual-location-select').value) || 'onsite';
    const dateInputEl = document.getElementById('manual-date-input');
    const todayStr = store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
    const date = (dateInputEl && dateInputEl.value) ? dateInputEl.value : todayStr;
    const startTimeVal = manualStartTimeInput ? manualStartTimeInput.value : '09:00';
    const endTimeVal = manualEndTimeInput ? manualEndTimeInput.value : '17:00';
    const hours = parseFloat(document.getElementById('manual-hours-input').value) || 0;
    const breakMins = parseInt(document.getElementById('manual-break-input').value) || 0;
    const notes = document.getElementById('manual-notes-input').value.trim() || 'Manual timesheet entry';

    const [sh, sm] = (startTimeVal || '09:00').split(':');
    const [eh, em] = (endTimeVal || '17:00').split(':');

    const startDateTime = new Date(`${date}T${sh || '09'}:${sm || '00'}:00`);
    let endDateTime = new Date(`${date}T${eh || '17'}:${em || '00'}:00`);
    if (endDateTime <= startDateTime) {
      endDateTime = new Date(endDateTime.getTime() + 24 * 60 * 60 * 1000);
    }

    const devHourlyRate = dev ? (parseFloat(dev.hourlyRate) || 0) : 5.00;
    const devCurrency = dev ? (dev.currencySymbol || '$') : '$';
    const devName = dev ? dev.name : 'Developer';
    const workedMinutes = Math.round(hours * 60);
    const totalEarnings = parseFloat(((hours) * devHourlyRate).toFixed(2));
    const recId = 'rec-' + (dev ? dev.id : devId) + '-' + Date.now();

    const rec = {
      id: recId,
      developerId: dev ? dev.id : devId,
      date,
      startTime: startDateTime.toISOString(),
      endTime: endDateTime.toISOString(),
      breakDurationMinutes: breakMins,
      workedMinutes,
      hourlyRate: devHourlyRate,
      currencySymbol: devCurrency,
      totalEarnings,
      projectId: projId,
      workLocation: location,
      taskNote: notes,
      isManual: true
    };

    store.addAttendanceRecord(rec);

    // Switch active developer in store so the dashboard immediately shows the employee's new log
    if (dev && dev.id) {
      store.setActiveDeveloper(dev.id);
      const cardDevSelect = document.getElementById('card-dev-select');
      if (cardDevSelect) cardDevSelect.value = dev.id;
      const terminalDevSelect = document.getElementById('terminal-dev-select');
      if (terminalDevSelect) terminalDevSelect.value = dev.id;
    }

    showToast(`✅ Saved attendance log for ${devName}`, 'success');
    modalManualEntry.classList.remove('active');
    formManualEntry.reset();
    renderAll();
  });

  // Project Modals (Add & Edit - Admin Only)
  const modalAddProject = document.getElementById('modal-add-project');
  const formAddProject = document.getElementById('form-add-project');
  const btnCloseAddProject = document.getElementById('btn-close-add-project');
  const btnCancelAddProject = document.getElementById('btn-cancel-add-project');

  const modalEditProject = document.getElementById('modal-edit-project');
  const formEditProject = document.getElementById('form-edit-project');
  const btnCloseEditProject = document.getElementById('btn-close-edit-project');
  const btnCancelEditProject = document.getElementById('btn-cancel-edit-project');

  if (btnOpenAddProject) {
    btnOpenAddProject.addEventListener('click', () => {
      if (!store.isAdmin()) {
        const pin = prompt('Enter Admin Master PIN (1410 or 0104) to create projects:');
        if (!pin || !store.isAdminPin(pin)) {
          alert('❌ Access Denied. Admin PIN required.');
          return;
        }
        store.loginAdmin(pin);
        updateHeaderAuthProfile();
      }
      formAddProject.reset();
      modalAddProject.classList.add('active');
    });
  }

  [btnCloseAddProject, btnCancelAddProject].forEach(b => {
    if (b) b.addEventListener('click', () => modalAddProject.classList.remove('active'));
  });

  if (formAddProject) {
    formAddProject.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!store.isAdmin()) {
        alert('❌ Only Administrators can add projects.');
        return;
      }
      const name = document.getElementById('proj-name-input').value.trim();
      const code = document.getElementById('proj-code-input').value.trim().toUpperCase();
      const description = document.getElementById('proj-desc-input').value.trim();
      const status = document.getElementById('proj-status-input').value;

      if (name && code) {
        store.addProject(name, code, description, status);
        showToast(`Created project [${code}] ${name}!`, 'success');
        modalAddProject.classList.remove('active');
        formAddProject.reset();
        renderAll();
      }
    });
  }

  window.openEditProjectModal = function(projId) {
    if (!store.isAdmin()) {
      const pin = prompt('Enter Admin Master PIN (1410 or 0104) to edit projects:');
      if (!pin || !store.isAdminPin(pin)) {
        alert('❌ Access Denied. Admin PIN required.');
        return;
      }
      store.loginAdmin(pin);
      updateHeaderAuthProfile();
    }

    const proj = store.getProjectById(projId);
    if (!proj) return;

    document.getElementById('edit-proj-id').value = proj.id;
    document.getElementById('edit-proj-code').value = proj.code;
    document.getElementById('edit-proj-name').value = proj.name;
    document.getElementById('edit-proj-desc').value = proj.description || '';
    document.getElementById('edit-proj-status').value = proj.status || 'Active';

    modalEditProject.classList.add('active');
  };

  [btnCloseEditProject, btnCancelEditProject].forEach(b => {
    if (b) b.addEventListener('click', () => modalEditProject.classList.remove('active'));
  });

  if (formEditProject) {
    formEditProject.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!store.isAdmin()) {
        alert('❌ Only Administrators can edit projects.');
        return;
      }
      const id = document.getElementById('edit-proj-id').value;
      const code = document.getElementById('edit-proj-code').value.trim().toUpperCase();
      const name = document.getElementById('edit-proj-name').value.trim();
      const description = document.getElementById('edit-proj-desc').value.trim();
      const status = document.getElementById('edit-proj-status').value;

      store.updateProject(id, { name, code, description, status });
      showToast(`Updated project [${code}] ${name}!`, 'success');
      modalEditProject.classList.remove('active');
      renderAll();
    });
  }

  window.deleteProjectConfirm = function(projId) {
    if (!store.isAdmin()) {
      const pin = prompt('Enter Admin Master PIN (1410 or 0104) to delete projects:');
      if (!pin || !store.isAdminPin(pin)) {
        alert('❌ Access Denied. Admin PIN required.');
        return;
      }
      store.loginAdmin(pin);
      updateHeaderAuthProfile();
    }

    const proj = store.getProjectById(projId);
    if (!proj) return;

    if (confirm(`Are you sure you want to delete project [${proj.code}] ${proj.name}?`)) {
      store.deleteProject(projId);
      showToast(`Deleted project: ${proj.name}`, 'info');
      renderAll();
    }
  };

  // Toast
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    } else if (type === 'warning') {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
    } else {
      iconSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    }

    toast.innerHTML = `${iconSvg} <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(50px)';
      toast.style.transition = 'all 200ms ease';
      setTimeout(() => toast.remove(), 200);
    }, 3500);
  }

  // ==========================================
  // Leaves & Requests View (Sprout HR Module)
  // ==========================================
  const requestsTableBody = document.getElementById('requests-table-body');
  const holidaysGrid = document.getElementById('holidays-grid');
  const creditVl = document.getElementById('credit-vl');
  const creditSl = document.getElementById('credit-sl');
  const creditEl = document.getElementById('credit-el');
  const btnOpenFileRequest = document.getElementById('btn-open-file-request');
  const modalFileRequest = document.getElementById('modal-file-request');
  const formFileRequest = document.getElementById('form-file-request');
  const reqTypeSelect = document.getElementById('req-type-select');
  const reqSubtypeGroup = document.getElementById('req-subtype-group');
  const reqEndDateGroup = document.getElementById('req-end-date-group');
  const reqTimeGroup = document.getElementById('req-time-group');
  const btnCloseFileRequest = document.getElementById('btn-close-file-request');
  const btnCancelFileRequest = document.getElementById('btn-cancel-file-request');

  function renderLeavesAndRequests() {
    const auth = store.getAuth();
    const currentDev = store.getActiveDeveloper();

    if (currentDev && currentDev.leaveCredits) {
      creditVl.textContent = `${currentDev.leaveCredits.vacation} Days`;
      creditSl.textContent = `${currentDev.leaveCredits.sick} Days`;
      creditEl.textContent = `${currentDev.leaveCredits.emergency} Days`;
    }

    // Render Requests Table
    const requests = store.isAdmin() ? store.getRequests('all') : store.getRequests(auth.devId);
    requestsTableBody.innerHTML = '';
    
    if (requests.length === 0) {
      requestsTableBody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 28px;">
            No filed applications found. Click <strong>+ File Application</strong> above to file a Leave, COA, or Overtime request.
          </td>
        </tr>
      `;
    } else {
      requests.forEach(req => {
        const dev = store.getDeveloperById(req.developerId) || { name: 'Unknown', initials: '?' };
        const tr = document.createElement('tr');
        
        let typeBadgeClass = 'badge-working';
        if (req.type === 'COA') typeBadgeClass = 'badge-break';
        if (req.type === 'Overtime') typeBadgeClass = 'badge-working';

        let statusBadge = `<span class="badge ${req.status === 'Approved' ? 'badge-working' : (req.status === 'Pending' ? 'badge-break' : 'badge-offline')}">${req.status}</span>`;

        let actionBtns = '-';
        if (store.isAdmin() && req.status === 'Pending') {
          actionBtns = `
            <button class="btn btn-success" style="padding: 4px 8px; font-size: 0.72rem;" onclick="approveRequest('${req.id}')">Approve</button>
            <button class="btn btn-danger" style="padding: 4px 8px; font-size: 0.72rem; margin-left: 4px;" onclick="rejectRequest('${req.id}')">Reject</button>
          `;
        }

        tr.innerHTML = `
          <td>
            <div style="font-weight: 700; color: var(--text-primary);">${req.type}</div>
            <div style="font-size: 0.75rem; color: var(--text-secondary);">${req.subType}</div>
          </td>
          <td>
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="width: 24px; height: 24px; border-radius: 50%; background: var(--accent-primary); display: flex; align-items: center; justify-content: center; font-size: 0.65rem; font-weight: 700; color: white;">
                ${dev.initials}
              </div>
              <span>${dev.name}</span>
            </div>
          </td>
          <td class="font-mono">${req.dateFiled}</td>
          <td class="font-mono">${req.startDate} ${req.endDate && req.endDate !== req.startDate ? 'to ' + req.endDate : (req.hours ? '(' + req.hours + ')' : '')}</td>
          <td style="max-width: 220px; font-size: 0.82rem; color: var(--text-secondary);">${req.reason}</td>
          <td>${statusBadge}</td>
          <td>${actionBtns}</td>
        `;
        requestsTableBody.appendChild(tr);
      });
    }

    // Render Philippine, CDO & Company Holidays Grid
    const holidays = store.getHolidays();
    holidaysGrid.innerHTML = '';
    holidays.forEach(h => {
      const isCDO = h.type.includes('CDO') || (h.location && h.location.includes('CDO'));
      const isCompany = h.type.includes('Company');
      const isCustom = isCDO || isCompany || h.type.includes('Special') || h.type.includes('Regional');
      
      let icon = '🇵🇭';
      let locTag = 'National';
      if (isCDO) {
        icon = '📍';
        locTag = 'Cagayan de Oro (CDO)';
      } else if (isCompany) {
        icon = '🏢';
        locTag = 'Company-Wide';
      }

      const card = document.createElement('div');
      card.className = `holiday-card ${isCustom ? 'holiday-card-custom' : ''}`;
      
      const deleteBtnHtml = (store.isAdmin() || isCustom) 
        ? `<button class="holiday-delete-btn" onclick="deleteHolidayConfirm('${h.date}', '${h.name.replace(/'/g, "\\'")}')" title="Delete holiday">🗑️</button>`
        : '';

      card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
            <span style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent-cyan); font-weight: 700;">${h.date}</span>
            <span class="badge" style="font-size: 0.65rem; background: rgba(99, 102, 241, 0.12); color: var(--accent-primary); padding: 2px 6px;">${icon} ${locTag}</span>
          </div>
          ${deleteBtnHtml}
        </div>
        <div style="font-weight: 700; font-size: 0.92rem; color: var(--text-primary); margin: 6px 0;">${h.name}</div>
        <div style="font-size: 0.74rem; color: var(--status-working); font-weight: 600;">${h.type}</div>
      `;
      holidaysGrid.appendChild(card);
    });
  }

  window.deleteHolidayConfirm = function(date, name) {
    if (!store.isAdmin()) {
      const pin = prompt('Enter Admin Master PIN (1410 or 0104) to delete holidays:');
      if (!pin || !store.isAdminPin(pin)) {
        alert('❌ Access Denied. Admin PIN required.');
        return;
      }
      store.loginAdmin(pin);
      updateHeaderAuthProfile();
    }

    if (confirm(`Remove holiday "${name}" on ${date}?`)) {
      store.deleteHoliday(date, name);
      showToast(`Removed holiday: ${name}`, 'info');
      renderLeavesAndRequests();
    }
  };

  // Holiday Modal & Presets Handlers
  const btnOpenAddHoliday = document.getElementById('btn-open-add-holiday');
  const modalAddHoliday = document.getElementById('modal-add-holiday');
  const formAddHoliday = document.getElementById('form-add-holiday');
  const btnCloseAddHoliday = document.getElementById('btn-close-add-holiday');
  const btnCancelAddHoliday = document.getElementById('btn-cancel-add-holiday');
  const holidayPresetSelect = document.getElementById('holiday-preset-select');

  if (holidayPresetSelect) {
    holidayPresetSelect.addEventListener('change', () => {
      const opt = holidayPresetSelect.options[holidayPresetSelect.selectedIndex];
      if (opt && opt.value) {
        const name = opt.getAttribute('data-name');
        const date = opt.getAttribute('data-date');
        const type = opt.getAttribute('data-type');
        const loc = opt.getAttribute('data-loc');

        if (name) document.getElementById('holiday-name-input').value = name;
        if (date) document.getElementById('holiday-date-input').value = date;
        if (type) document.getElementById('holiday-type-select').value = type;
        if (loc) document.getElementById('holiday-location-select').value = loc;
      }
    });
  }

  if (btnOpenAddHoliday) {
    btnOpenAddHoliday.addEventListener('click', () => {
      if (!store.isAdmin()) {
        const pin = prompt('Enter Admin Master PIN (1410 or 0104) to add holidays:');
        if (!pin || !store.isAdminPin(pin)) {
          alert('❌ Access Denied. Admin PIN required.');
          return;
        }
        store.loginAdmin(pin);
        updateHeaderAuthProfile();
      }
      formAddHoliday.reset();
      document.getElementById('holiday-date-input').value = store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
      modalAddHoliday.classList.add('active');
    });
  }

  if (btnCloseAddHoliday && btnCancelAddHoliday) {
    [btnCloseAddHoliday, btnCancelAddHoliday].forEach(b => b.addEventListener('click', () => {
      modalAddHoliday.classList.remove('active');
    }));
  }

  if (formAddHoliday) {
    formAddHoliday.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!store.isAdmin()) {
        alert('❌ Only Administrators can add holidays.');
        return;
      }
      const name = document.getElementById('holiday-name-input').value.trim();
      const date = document.getElementById('holiday-date-input').value;
      const type = document.getElementById('holiday-type-select').value;
      const location = document.getElementById('holiday-location-select').value;

      if (name && date) {
        store.addHoliday({ name, date, type, location });
        showToast(`Added holiday "${name}" on ${date}!`, 'success');
        modalAddHoliday.classList.remove('active');
        formAddHoliday.reset();
        renderLeavesAndRequests();
      }
    });
  }

  window.approveRequest = function(reqId) {
    store.updateRequestStatus(reqId, 'Approved');
    showToast('Application Approved successfully!', 'success');
    renderLeavesAndRequests();
    renderAll();
    if (typeof renderPaydayWidgets === 'function') renderPaydayWidgets();
  };

  window.rejectRequest = function(reqId) {
    store.updateRequestStatus(reqId, 'Rejected');
    showToast('Application Rejected.', 'info');
    renderLeavesAndRequests();
    renderAll();
    if (typeof renderPaydayWidgets === 'function') renderPaydayWidgets();
  };

  // ==========================================
  // PayDay Sprout My Stuff & Apply Dropdown Handlers
  // ==========================================

  // Toggle Apply Dropdown
  if (btnApplyDropdownToggle && applyMenuDropdown) {
    btnApplyDropdownToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      applyMenuDropdown.classList.toggle('active');
    });

    document.addEventListener('click', () => {
      applyMenuDropdown.classList.remove('active');
    });
  }

  // Helper to open specific Sprout Request modal
  window.openSpecificRequestModal = function(type) {
    applyMenuDropdown.classList.remove('active');
    document.getElementById('req-start-date').value = store.getLocalDateStr ? store.getLocalDateStr(new Date()) : `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;

    if (type === 'Leave' && !store.isFeatureEnabled('leaveCreditsEnabled')) {
      showToast('⚖️ Paid leave tracking is disabled under No Work, No Pay. Switched to Certificate of Attendance (COA).', 'info');
      type = 'COA';
    } else if (type === 'Overtime' && !store.isFeatureEnabled('overtimeFilingEnabled')) {
      showToast('⏰ Overtime filing form is disabled. Hours are computed directly from clocked time.', 'info');
      return;
    } else if (type === 'Undertime' && !store.isFeatureEnabled('undertimeFilingEnabled')) {
      showToast('⏱️ Undertime filing is disabled. Clocking out early automatically reflects in billable hours.', 'info');
      return;
    }

    if (type === 'COA') {
      reqTypeSelect.value = 'COA';
      reqSubtypeGroup.style.display = 'none';
      reqEndDateGroup.style.display = 'none';
      reqTimeGroup.style.display = 'block';
      document.getElementById('req-time-input').placeholder = 'e.g. Missed Time OUT at 05:30 PM (Forgot to clock out)';
    } else if (type === 'Overtime') {
      reqTypeSelect.value = 'Overtime';
      reqSubtypeGroup.style.display = 'none';
      reqEndDateGroup.style.display = 'none';
      reqTimeGroup.style.display = 'block';
      document.getElementById('req-time-input').placeholder = 'e.g. 2.5 hours post-shift (API deployment)';
    } else {
      reqTypeSelect.value = 'Leave';
      reqSubtypeGroup.style.display = 'block';
      reqEndDateGroup.style.display = 'block';
      reqTimeGroup.style.display = 'none';
    }

    modalFileRequest.classList.add('active');
  };

  function renderPaydayWidgets() {
    const activeDev = store.getActiveDeveloper();
    if (!activeDev) return;
    const now = new Date();

    if (greetingTodayDate) {
      greetingTodayDate.textContent = `📅 Today is ${now.getMonth() + 1}/${now.getDate()}/${String(now.getFullYear()).slice(-2)}`;
    }

    // Keep Card 1 profile details in sync with activeDev
    if (terminalDevAvatar) {
      terminalDevAvatar.textContent = activeDev.initials || 'DV';
      terminalDevAvatar.style.background = activeDev.avatarColor || '#6366f1';
    }
    if (terminalDevName) terminalDevName.textContent = activeDev.name || 'Developer';
    if (terminalDevRole) terminalDevRole.textContent = activeDev.role || 'Software Developer';
    if (terminalDevRate) terminalDevRate.textContent = `Rate: Confidential 🔒`;

    // Render Leave credits in My Stuff card
    if (activeDev.leaveCredits) {
      const vl = document.getElementById('mystuff-credit-vl');
      const sl = document.getElementById('mystuff-credit-sl');
      const el = document.getElementById('mystuff-credit-el');
      if (vl) vl.textContent = activeDev.leaveCredits.vacation ?? 14;
      if (sl) sl.textContent = activeDev.leaveCredits.sick ?? 10;
      if (el) el.textContent = activeDev.leaveCredits.emergency ?? 5;
    }

    // Render Recent IN / OUT logs in Attendance card (PayDay style) - All Days / All Time
    if (paydayRecentTimelogs) {
      const allRecords = store.getState().attendanceRecords || [];
      const records = allRecords
        .filter(r => r && r.developerId === activeDev.id)
        .sort((a, b) => {
          const timeA = new Date(a.startTime || a.date).getTime();
          const timeB = new Date(b.startTime || b.date).getTime();
          return timeB - timeA;
        });

      const isCurrentlyActive = activeDev && activeDev.activeSession && (activeDev.status === 'working' || activeDev.status === 'break');
      const badgeTimelog = document.getElementById('badge-timelog-count');
      if (badgeTimelog) {
        const totalCount = records.length + (isCurrentlyActive ? 1 : 0);
        badgeTimelog.textContent = `All Time (${totalCount} ${totalCount === 1 ? 'log' : 'logs'})`;
      }
      paydayRecentTimelogs.innerHTML = '';

      if (records.length === 0 && !isCurrentlyActive) {
        paydayRecentTimelogs.innerHTML = `
          <div style="font-size: 0.82rem; color: var(--text-muted); padding: 14px 10px; text-align: center; background: var(--bg-tertiary); border-radius: var(--radius-md); border: 1px dashed var(--border-color);">
            No attendance records yet for <strong>${activeDev.name}</strong>.<br>
            <span style="font-size: 0.76rem; color: var(--accent-cyan); display: inline-block; margin-top: 4px;">Punch <strong>Time IN</strong> above to log your shift.</span>
          </div>
        `;
      } else {
        // If developer is CURRENTLY clocked in (active session), display the active session live right at the top
        if (isCurrentlyActive && activeDev.activeSession && activeDev.activeSession.startTime) {
          const actDate = new Date(activeDev.activeSession.startTime);
          const datePart = `${String(actDate.getMonth() + 1).padStart(2, '0')}/${String(actDate.getDate()).padStart(2, '0')}/${String(actDate.getFullYear()).slice(-2)}`;
          const inTime = actDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const locBadge = (activeDev.activeSession.workLocation === 'wfh') ? '🏠 WFH' : '🏢 Onsite';

          const cardOngoing = document.createElement('div');
          cardOngoing.style.padding = '8px 12px';
          cardOngoing.style.background = 'rgba(6, 182, 212, 0.08)';
          cardOngoing.style.border = '1px solid rgba(6, 182, 212, 0.35)';
          cardOngoing.style.borderRadius = 'var(--radius-md)';
          cardOngoing.style.marginBottom = '8px';
          cardOngoing.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
              <span style="font-weight: 700; font-size: 0.84rem; color: var(--accent-cyan);">📅 ${datePart} (Active Today)</span>
              <div style="display: flex; align-items: center; gap: 6px;">
                <span style="font-size: 0.72rem; font-weight: 600; color: var(--text-secondary);">${locBadge}</span>
                <button type="button" class="btn btn-secondary btn-sm btn-cancel-active-shift" title="Cancel/Reset this active shift" style="padding: 2px 7px; font-size: 0.68rem; color: #f59e0b; border-color: rgba(245, 158, 11, 0.35); background: rgba(245, 158, 11, 0.1); border-radius: var(--radius-sm); cursor: pointer;">
                  ❌ Reset Shift
                </button>
              </div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.84rem; padding: 2px 0;">
              <span style="font-weight: 700; color: #10b981; display: inline-flex; align-items: center; gap: 4px;">🟢 IN</span>
              <span class="font-mono" style="font-weight: 600;">${inTime}</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.84rem; padding: 2px 0;">
              <span style="font-weight: 700; color: #f59e0b; display: inline-flex; align-items: center; gap: 4px;">🟡 OUT</span>
              <span class="font-mono" style="color: var(--accent-cyan); font-weight: 700;">Shift Ongoing...</span>
            </div>
          `;

          const btnCancelShift = cardOngoing.querySelector('.btn-cancel-active-shift');
          if (btnCancelShift) {
            btnCancelShift.addEventListener('click', (e) => {
              e.stopPropagation();
              if (confirm(`Do you want to cancel and clear the active ongoing shift for ${activeDev.name}?`)) {
                if (attendance && attendance.cancelActiveSession) {
                  attendance.cancelActiveSession(activeDev.id);
                } else {
                  activeDev.status = 'offline';
                  activeDev.activeSession = null;
                  store.saveState(true);
                  store.postStateToServer(store.getState());
                }
                showToast(`Active shift cancelled for ${activeDev.name}.`, 'info');
                renderAll();
              }
            });
          }

          paydayRecentTimelogs.appendChild(cardOngoing);
        }

        records.forEach(r => {
          const datePart = (r.date && r.date.includes('-')) 
            ? r.date.split('-').slice(1).join('/') + '/' + r.date.split('-')[0].slice(-2)
            : (r.date || 'Today');
          const inTime = r.startTime ? new Date(r.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--';
          const outTime = r.endTime ? new Date(r.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--';
          const hrs = r.workedMinutes != null ? `${(r.workedMinutes / 60).toFixed(2)} hrs` : '';
          const loc = r.workLocation === 'wfh' ? '🏠 WFH' : '🏢 Onsite';

          const entryCard = document.createElement('div');
          entryCard.style.padding = '8px 12px';
          entryCard.style.background = 'var(--bg-tertiary)';
          entryCard.style.border = '1px solid var(--border-color)';
          entryCard.style.borderRadius = 'var(--radius-md)';
          entryCard.style.marginBottom = '8px';
          entryCard.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
              <span style="font-weight: 600; font-size: 0.84rem; color: var(--text-primary);">📅 ${datePart}</span>
              <div style="display: flex; align-items: center; gap: 6px;">
                <span style="font-size: 0.72rem; color: var(--text-muted);">${loc}</span>
                ${hrs ? `<span class="badge badge-working" style="font-size: 0.68rem; padding: 2px 6px;">${hrs}</span>` : ''}
                <button type="button" class="btn btn-secondary btn-sm btn-edit-card-log" title="Edit date, time in, time out, and notes" style="padding: 2px 7px; font-size: 0.68rem; color: var(--accent-primary); border-color: rgba(99, 102, 241, 0.35); background: rgba(99, 102, 241, 0.08); border-radius: var(--radius-sm); cursor: pointer; display: inline-flex; align-items: center; gap: 2px;">
                  ✏️ Edit
                </button>
                <button type="button" class="btn btn-secondary btn-sm btn-delete-card-log" title="Delete this attendance log (e.g. duplicate)" style="padding: 2px 7px; font-size: 0.68rem; color: var(--status-danger); border-color: rgba(239, 68, 68, 0.35); background: rgba(239, 68, 68, 0.08); border-radius: var(--radius-sm); cursor: pointer; display: inline-flex; align-items: center; gap: 2px;">
                  🗑️ Delete
                </button>
              </div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.84rem; padding: 2px 0;">
              <span style="font-weight: 700; color: #10b981; display: inline-flex; align-items: center; gap: 4px;">🟢 IN</span>
              <span class="font-mono">${inTime}</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.84rem; padding: 2px 0;">
              <span style="font-weight: 700; color: #f59e0b; display: inline-flex; align-items: center; gap: 4px;">🔴 OUT</span>
              <span class="font-mono">${outTime}</span>
            </div>
          `;

          const btnEdit = entryCard.querySelector('.btn-edit-card-log');
          if (btnEdit) {
            btnEdit.addEventListener('click', (e) => {
              e.stopPropagation();
              if (typeof window.openEditRecordModal === 'function') {
                window.openEditRecordModal(r.id);
              }
            });
          }

          const btnDelete = entryCard.querySelector('.btn-delete-card-log');
          if (btnDelete) {
            btnDelete.addEventListener('click', (e) => {
              e.stopPropagation();
              if (confirm(`Are you sure you want to delete this attendance log (${datePart}: IN ${inTime} - OUT ${outTime})?`)) {
                store.deleteAttendanceRecord(r.id);
                showToast(`🗑️ Attendance log for ${datePart} deleted.`, 'info');
                renderAll();
              }
            });
          }

          paydayRecentTimelogs.appendChild(entryCard);
        });
      }
    }

    // Render Pending Requests in My Stuff card
    if (myStuffPendingList) {
      const pending = store.getRequests(activeDev.id).filter(r => r.status === 'Pending').slice(0, 2);
      myStuffPendingList.innerHTML = '';

      if (pending.length === 0) {
        myStuffPendingList.innerHTML = `<div style="font-size: 0.78rem; color: var(--text-muted); padding: 4px 0;">No pending applications</div>`;
      } else {
        pending.forEach(p => {
          const div = document.createElement('div');
          div.style.display = 'flex';
          div.style.justifyContent = 'space-between';
          div.style.fontSize = '0.78rem';
          div.style.padding = '4px 0';
          div.innerHTML = `
            <span>${p.startDate.slice(5)} - ${p.type}</span>
            <span class="badge badge-break" style="font-size: 0.65rem;">Pending</span>
          `;
          myStuffPendingList.appendChild(div);
        });
      }
    }
  }

  [btnCloseFileRequest, btnCancelFileRequest].forEach(b => b.addEventListener('click', () => {
    modalFileRequest.classList.remove('active');
  }));

  reqTypeSelect.addEventListener('change', () => {
    const val = reqTypeSelect.value;
    if (val === 'Leave') {
      reqSubtypeGroup.style.display = 'block';
      reqEndDateGroup.style.display = 'block';
      reqTimeGroup.style.display = 'none';
    } else if (val === 'COA') {
      reqSubtypeGroup.style.display = 'none';
      reqEndDateGroup.style.display = 'none';
      reqTimeGroup.style.display = 'block';
      document.getElementById('req-time-input').placeholder = 'e.g. Missed Time OUT at 05:00 PM';
    } else if (val === 'Overtime') {
      reqSubtypeGroup.style.display = 'none';
      reqEndDateGroup.style.display = 'none';
      reqTimeGroup.style.display = 'block';
      document.getElementById('req-time-input').placeholder = 'e.g. 2.5 hours post-shift';
    }
  });

  formFileRequest.addEventListener('submit', (e) => {
    e.preventDefault();
    const auth = store.getAuth();
    const devId = auth.devId || store.getState().activeDeveloperId;
    const type = reqTypeSelect.value;
    const subType = (type === 'Leave') ? document.getElementById('req-subtype-select').value : type;
    const startDate = document.getElementById('req-start-date').value;
    const endDate = document.getElementById('req-end-date').value || startDate;
    const hours = document.getElementById('req-time-input').value;
    const reason = document.getElementById('req-reason-input').value.trim();

    store.addRequest({
      developerId: devId,
      type,
      subType,
      startDate,
      endDate,
      hours,
      reason
    });

    showToast(`Submitted ${type} application for approval!`, 'success');
    modalFileRequest.classList.remove('active');
    formFileRequest.reset();
    renderLeavesAndRequests();
  });

  function renderAll() {
    updateForexUI(store.getUsdToPhpRate());
    renderProjectDropdowns();
    renderEmployeeDropdown();
    setDefaultWorkLocation();
    renderClockTerminal();
    renderAttendanceBoard();
    populatePayrollDevFilter();
    renderTimesheetsAndPayroll();
    renderSettings();
    renderLeavesAndRequests();
    renderPaydayWidgets();
    updateHeaderAuthProfile();
    updateTerminalGpsStatus();
    applyFeatureVisibility();
  }

  // ==========================================
  // Manager & Admin Onboarding Guide (Operations Manager Tutorial Suite)
  // ==========================================

  function openManagerGuideModal() {
    if (!store.isAdmin()) {
      showToast('🔒 Access Restricted: Manager Guide is confidential to Management (Admin PIN 1410 required).', 'warning');
      return;
    }
    if (modalManagerGuide) {
      modalManagerGuide.classList.add('active');
    }
  }

  function closeManagerGuideModal() {
    if (modalManagerGuide) {
      modalManagerGuide.classList.remove('active');
    }
  }

  if (btnHeaderGuide) {
    btnHeaderGuide.addEventListener('click', openManagerGuideModal);
  }

  if (btnOpenGuideModalFromSettings) {
    btnOpenGuideModalFromSettings.addEventListener('click', openManagerGuideModal);
  }

  if (btnCloseManagerGuide) {
    btnCloseManagerGuide.addEventListener('click', closeManagerGuideModal);
  }

  if (btnCloseManagerGuideFooter) {
    btnCloseManagerGuideFooter.addEventListener('click', closeManagerGuideModal);
  }

  const sampleStaffInvitationText = `Hi team! We are now using DevTrack for daily attendance, time off, and payroll.\n\n🌐 App URL: https://diverse-ideas-attendance.vercel.app\n🔑 Your Access PIN: [Your 4-Digit PIN]\n\nDaily Steps:\n1. Open the link on your laptop or phone.\n2. Tap your profile name and enter your 4-digit PIN.\n3. Click [Time IN] at shift start, [Break] for lunch, and [Time OUT] when finishing work.\n4. To file Leaves or missed time punches, use [📁 My Stuff -> Apply -> Certificate of Attendance (COA) / Leave].`;

  function copyInvitationText(btnElement, labelElementId) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(sampleStaffInvitationText).then(() => {
        const label = document.getElementById(labelElementId);
        if (label) {
          const originalText = label.textContent;
          label.textContent = '✅ Copied Invitation to Clipboard!';
          setTimeout(() => {
            label.textContent = originalText;
          }, 3000);
        }
        showToast('Invitation message copied to clipboard!', 'success');
      }).catch(() => {
        fallbackCopyText(sampleStaffInvitationText);
      });
    } else {
      fallbackCopyText(sampleStaffInvitationText);
    }
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast('Invitation message copied to clipboard!', 'success');
    } catch (err) {
      alert('Please manually copy the text from the screen.');
    }
    document.body.removeChild(textarea);
  }

  if (btnCopyStaffMsg) {
    btnCopyStaffMsg.addEventListener('click', () => copyInvitationText(btnCopyStaffMsg, 'btn-copy-staff-msg-label'));
  }

  // ==========================================
  // Universal Change PIN Controller (Self-Service)
  // ==========================================

  window.openChangePinModal = function() {
    const auth = store.getAuth();
    if (!auth || !auth.isAuthenticated) {
      showToast('Please log in with your PIN first.', 'warning');
      checkAuth();
      return;
    }

    if (formChangePin) formChangePin.reset();
    if (changePinAlert) {
      changePinAlert.style.display = 'none';
      changePinAlert.textContent = '';
    }

    if (auth.role === 'admin') {
      if (changePinModalTitle) changePinModalTitle.textContent = 'Change Admin Master PIN';
      if (changePinModalUser) changePinModalUser.textContent = 'Administrator • Master Security PIN';
    } else {
      const dev = store.getDeveloperById(auth.devId);
      const name = dev ? dev.name : 'Staff Member';
      const role = dev ? dev.role : 'Developer';
      if (changePinModalTitle) changePinModalTitle.textContent = 'Change My Access PIN';
      if (changePinModalUser) changePinModalUser.textContent = `${name} (${role}) • Private 4-Digit Passcode`;
    }

    if (modalChangePin) {
      modalChangePin.classList.add('active');
      setTimeout(() => {
        if (inputCurrentPin) inputCurrentPin.focus();
      }, 100);
    }
  };

  if (btnHeaderChangePin) {
    btnHeaderChangePin.addEventListener('click', window.openChangePinModal);
  }

  [btnCloseChangePin, btnCancelChangePin].forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        if (modalChangePin) modalChangePin.classList.remove('active');
      });
    }
  });

  if (formChangePin) {
    formChangePin.addEventListener('submit', (e) => {
      e.preventDefault();
      const auth = store.getAuth();
      if (!auth || !auth.isAuthenticated) return;

      const currentPin = inputCurrentPin.value.trim();
      const newPin = inputNewPin.value.trim();
      const confirmPin = inputConfirmPin.value.trim();

      function showAlert(msg, isError = true) {
        if (changePinAlert) {
          changePinAlert.style.display = 'block';
          changePinAlert.style.background = isError ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)';
          changePinAlert.style.border = isError ? '1px solid rgba(239, 68, 68, 0.3)' : '1px solid rgba(16, 185, 129, 0.3)';
          changePinAlert.style.color = isError ? '#f87171' : 'var(--status-working)';
          changePinAlert.textContent = msg;
        }
      }

      if (!/^\d{4}$/.test(newPin)) {
        showAlert('❌ New PIN must be exactly 4 numeric digits (e.g. 1234).');
        inputNewPin.focus();
        return;
      }

      if (newPin !== confirmPin) {
        showAlert('❌ New PIN and Confirm PIN do not match.');
        inputConfirmPin.focus();
        return;
      }

      if (auth.role === 'admin') {
        if (!store.isAdminPin(currentPin)) {
          showAlert('❌ Current Admin PIN is incorrect.');
          inputCurrentPin.focus();
          return;
        }

        store.setAdminPin(newPin);
        showToast(`👑 Administrator Master PIN changed successfully to ${newPin}!`, 'success');
        modalChangePin.classList.remove('active');
        renderAll();
      } else {
        const dev = store.getDeveloperById(auth.devId);
        if (!dev) return;

        if (String(dev.pin).trim() !== currentPin) {
          showAlert(`❌ Current PIN for ${dev.name} is incorrect.`);
          inputCurrentPin.focus();
          return;
        }

        if (store.isAdminPin(newPin)) {
          showAlert('❌ This PIN is reserved for the Administrator (1410 / 0104). Please choose a different 4-digit code.');
          inputNewPin.focus();
          return;
        }

        store.updateDeveloper(dev.id, { pin: newPin });
        showToast(`✅ Your PIN has been changed to ${newPin}! Use this PIN on your next login.`, 'success');
        modalChangePin.classList.remove('active');
        renderAll();
      }
    });
  }

  window.openFeatureSettingsDirectly = function() {
    const navBtnSettings = document.getElementById('nav-btn-settings');
    if (navBtnSettings) navBtnSettings.click();
    setTimeout(() => {
      const subtabBtnFeatures = document.getElementById('subtab-btn-features');
      if (subtabBtnFeatures) {
        subtabBtnFeatures.click();
        subtabBtnFeatures.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 60);
  };

  // Live Database & Server Sync Status Listener
  const modalSyncInfo = document.getElementById('modal-sync-info');
  const btnCloseSyncInfo = document.getElementById('btn-close-sync-info');
  const btnCloseSyncInfoFooter = document.getElementById('btn-close-sync-info-footer');
  const btnModalForceSync = document.getElementById('btn-modal-force-sync');
  const btnSettingsForceSync = document.getElementById('btn-settings-force-sync');
  const btnOpenSyncGuideSettings = document.getElementById('btn-open-sync-guide-settings');
  const btnCopyFirebaseRules = document.getElementById('btn-copy-firebase-rules');
  const syncModalStatusBadge = document.getElementById('sync-modal-status-badge');
  const syncModalRulesGuide = document.getElementById('sync-modal-rules-guide');
  const settingsSyncStatusBadge = document.getElementById('settings-sync-status-badge');

  function updateSyncBadgeElements(badgeEl, status, isConnected) {
    if (!badgeEl) return;
    if (status === 'saving') {
      badgeEl.textContent = 'Syncing...';
      badgeEl.style.background = 'rgba(245, 158, 11, 0.15)';
      badgeEl.style.color = '#d97706';
    } else if (status === 'locked') {
      badgeEl.textContent = '⚠️ Locked (Firebase 401)';
      badgeEl.style.background = 'rgba(239, 68, 68, 0.15)';
      badgeEl.style.color = '#ef4444';
    } else if (isConnected || status === 'synced') {
      badgeEl.textContent = '🟢 Cloud Synced (Firebase)';
      badgeEl.style.background = 'rgba(16, 185, 129, 0.15)';
      badgeEl.style.color = '#10b981';
    } else {
      badgeEl.textContent = '🟡 Local Mode (Offline)';
      badgeEl.style.background = 'rgba(99, 102, 241, 0.15)';
      badgeEl.style.color = '#6366f1';
    }
  }

  window.addEventListener('devtrack:syncStatus', (e) => {
    if (!syncStatusIndicator || !syncStatusDot || !syncStatusText) return;
    const { status, isServerConnected } = e.detail || {};

    updateSyncBadgeElements(syncModalStatusBadge, status, isServerConnected);
    updateSyncBadgeElements(settingsSyncStatusBadge, status, isServerConnected);

    if (status === 'saving') {
      syncStatusIndicator.style.background = 'rgba(245, 158, 11, 0.12)';
      syncStatusIndicator.style.borderColor = 'rgba(245, 158, 11, 0.3)';
      syncStatusIndicator.style.color = '#d97706';
      syncStatusDot.style.background = '#f59e0b';
      syncStatusText.textContent = 'Syncing...';
      syncStatusIndicator.title = 'Syncing changes to cloud...';
    } else if (status === 'locked') {
      syncStatusIndicator.style.background = 'rgba(239, 68, 68, 0.12)';
      syncStatusIndicator.style.borderColor = 'rgba(239, 68, 68, 0.35)';
      syncStatusIndicator.style.color = '#ef4444';
      syncStatusDot.style.background = '#ef4444';
      syncStatusText.textContent = '⚠️ Cloud Locked (401)';
      syncStatusIndicator.title = 'Firebase rules locked. Click for 30-second fix to unlock live sync.';
    } else if (isServerConnected || status === 'synced') {
      syncStatusIndicator.style.background = 'rgba(16, 185, 129, 0.12)';
      syncStatusIndicator.style.borderColor = 'rgba(16, 185, 129, 0.25)';
      syncStatusIndicator.style.color = '#10b981';
      syncStatusDot.style.background = '#10b981';
      syncStatusText.textContent = 'Cloud Synced (Firebase)';
      syncStatusIndicator.title = 'Real-time Cloud Sync Active. Click to inspect or force refresh.';
    } else {
      syncStatusIndicator.style.background = 'rgba(99, 102, 241, 0.12)';
      syncStatusIndicator.style.borderColor = 'rgba(99, 102, 241, 0.25)';
      syncStatusIndicator.style.color = '#6366f1';
      syncStatusDot.style.background = '#6366f1';
      syncStatusText.textContent = 'Saved (Local)';
      syncStatusIndicator.title = 'Data saved locally. Click to inspect cloud sync status.';
    }
  });

  // Open Cloud Sync modal on clicking status indicator
  if (syncStatusIndicator) {
    syncStatusIndicator.style.cursor = 'pointer';
    syncStatusIndicator.addEventListener('click', () => {
      if (modalSyncInfo) modalSyncInfo.classList.add('active');
    });
  }

  if (btnCloseSyncInfo) {
    btnCloseSyncInfo.addEventListener('click', () => {
      if (modalSyncInfo) modalSyncInfo.classList.remove('active');
    });
  }
  if (btnCloseSyncInfoFooter) {
    btnCloseSyncInfoFooter.addEventListener('click', () => {
      if (modalSyncInfo) modalSyncInfo.classList.remove('active');
    });
  }
  if (btnOpenSyncGuideSettings) {
    btnOpenSyncGuideSettings.addEventListener('click', () => {
      if (modalSyncInfo) modalSyncInfo.classList.add('active');
    });
  }

  async function triggerManualForceSync() {
    showToast('🔄 Synchronizing with Firebase Cloud...', 'info');
    try {
      await store.fetchServerState(true);
      await store.postStateToServer(store.getState());
      if (store.isServerConnected) {
        showToast('✅ Cloud Sync Successful! Data is identical across all devices.', 'success');
      } else {
        showToast('⚠️ Cloud database returned 401 (Rules locked in Firebase Console).', 'warning');
      }
      renderAll();
    } catch (e) {
      showToast('⚠️ Could not connect to cloud: ' + e.message, 'warning');
    }
  }

  if (btnModalForceSync) {
    btnModalForceSync.addEventListener('click', triggerManualForceSync);
  }
  if (btnSettingsForceSync) {
    btnSettingsForceSync.addEventListener('click', triggerManualForceSync);
  }

  if (btnCopyFirebaseRules) {
    btnCopyFirebaseRules.addEventListener('click', () => {
      const rules = `{\n  "rules": {\n    ".read": true,\n    ".write": true\n  }\n}`;
      navigator.clipboard.writeText(rules).then(() => {
        showToast('📋 Copied Firebase Rules to clipboard!', 'success');
      }).catch(() => {
        showToast('Select and copy the rules text manually.', 'info');
      });
    });
  }

  // Auto-Timeout Broadcast Listener
  window.addEventListener('devtrack:autoTimedOut', (e) => {
    const { timedOutDevs } = e.detail || {};
    if (Array.isArray(timedOutDevs) && timedOutDevs.length > 0) {
      const names = timedOutDevs.map(t => t.dev.name).join(', ');
      showToast(`⏱️ Auto-Timeout: ${names} automatically clocked out at 5:00 PM per company schedule policy.`, 'info');
      renderAll();
    }
  });

  // Subscribe to store updates (Cloud/Firebase sync, cross-tab updates, etc.)
  store.subscribe(() => {
    try {
      const currentAuth = store.getAuth();
      if (currentAuth && currentAuth.isAuthenticated) {
        if (authLockScreen) {
          authLockScreen.style.setProperty('display', 'none', 'important');
        }
        renderClockTerminal();
        renderAttendanceBoard();
        renderTimesheetsAndPayroll();
        renderLeavesAndRequests();
        renderPaydayWidgets();
        updateHeaderAuthProfile();
      } else {
        if (authLockScreen && authLockScreen.style.display !== 'none') {
          renderAuthLockScreen(true);
        }
      }
    } catch (err) {
      console.warn('Store subscriber warning:', err);
    }
  });

  initHeaderClock();
  initSettingsSubtabs();
  checkAuth();
  if (attendance && attendance.checkAutoTimeouts) {
    attendance.checkAutoTimeouts();
  }
  renderAll();
  setTimeout(() => {
    fetchLiveExchangeRate(false);
    startForexAutoSync();
  }, 1200);
});

