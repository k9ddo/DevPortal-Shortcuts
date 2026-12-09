// ==UserScript==
// @name            D.D.P.S — Discord Dev Portal Shortcuts 
// @description     A UserScript that automatically enables the hidden Discord widget editor on the Developer Portal, adds Alt+W for widget navigation/modals, Alt+C for custom copied animation, Alt+T for dynamic token slide-down banners, and Alt+Q for a manual sticky-note style OAuth2 redirect URI copy assist, with redundant reload protection.
// @version         1.1
// @namespace       discord:99_Shadow_90
// @author          k9ddo
// @match           https://discord.com/developers/applications*
// @icon            https://media.licdn.com/dms/image/v2/D560BAQEj5DryL5O_7g/company-logo_200_200/B56Zi.iuHcHkAI-/0/1755543429939/discord_developers_logo?e=2147483647&v=beta&t=mDfN874nMC5IC2_pq1VXhbbj2YHEr3OB1ruQK7h1nG4
// @grant           none
// @license         MIT
// @run-at          document-idle
// ==/UserScript==

(function() {
    const REDIRECT_URI = 'https://discord.com/';

    const interval = setInterval(() => {
        if (typeof window.webpackChunkdiscord_developers !== 'undefined') {
            clearInterval(interval);
            try {
                let _mods = window.webpackChunkdiscord_developers.push([[Symbol()],{},r=>r.c]);
                window.webpackChunkdiscord_developers.pop();

                let findByProps = (...props) => {
                    for (let m of Object.values(_mods)) {
                        try {
                            if (!m.exports || m.exports === window) continue;
                            if (props.every((x) => m.exports?.[x])) return m.exports;

                            for (let ex in m.exports) {
                                if (props.every((x) => m.exports?.[ex]?.[x]) && m.exports[ex][Symbol.toStringTag] !== 'IntlMessagesProxy') return m.exports[ex];
                            }
                        } catch {}
                    }
                };

                findByProps("getAll").getAll().find(e => e.getName() === "ApexExperimentStore").createOverride("2026-03-widget-config-editor", 1);
            } catch (e) {
                console.error("Widget enabler failed:", e);
            }
        }
    }, 500);

    function showTutorialModal() {
        if (document.getElementById('widget-tutorial-modal')) return;

        const backdrop = document.createElement('div');
        backdrop.id = 'widget-tutorial-modal';
        backdrop.style.position = 'fixed';
        backdrop.style.top = '0';
        backdrop.style.left = '0';
        backdrop.style.width = '100vw';
        backdrop.style.height = '100vh';
        backdrop.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';
        backdrop.style.backdropFilter = 'blur(8px)';
        backdrop.style.webkitBackdropFilter = 'blur(8px)';
        backdrop.style.display = 'flex';
        backdrop.style.justifyContent = 'center';
        backdrop.style.alignItems = 'center';
        backdrop.style.zIndex = '99999';
        backdrop.style.fontFamily = 'gg sans, Helvetica Neue, Helvetica, Arial, sans-serif';

        const modal = document.createElement('div');
        modal.style.background = 'linear-gradient(135deg, #0a0f1d 0%, #000000 100%)';
        modal.style.borderRadius = '16px';
        modal.style.width = '600px';
        modal.style.padding = '28px';
        modal.style.position = 'relative';
        modal.style.boxShadow = '0 24px 60px rgba(0, 0, 0, 0.85), inset 0 1px 2px rgba(255, 255, 255, 0.1), inset 0 10px 20px rgba(13, 25, 50, 0.5)';
        modal.style.border = '1px solid #1d2433';
        modal.style.display = 'flex';
        modal.style.flexDirection = 'column';
        modal.style.alignItems = 'center';

        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '&#x2715;';
        closeBtn.style.position = 'absolute';
        closeBtn.style.top = '18px';
        closeBtn.style.right = '18px';
        closeBtn.style.background = 'none';
        closeBtn.style.border = 'none';
        closeBtn.style.color = '#72767d';
        closeBtn.style.fontSize = '18px';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.transition = 'color 0.15s ease, transform 0.15s ease';

        closeBtn.onmouseenter = () => {
            closeBtn.style.color = '#dbdee1';
            closeBtn.style.transform = 'scale(1.1) rotate(90deg)';
        };
        closeBtn.onmouseleave = () => {
            closeBtn.style.color = '#72767d';
            closeBtn.style.transform = 'scale(1) rotate(0deg)';
        };
        closeBtn.onclick = () => backdrop.remove();

        const title = document.createElement('h2');
        title.innerText = 'Open your app to go to widget menu';
        title.style.color = '#f2f3f5';
        title.style.fontSize = '20px';
        title.style.fontWeight = '600';
        title.style.margin = '10px 0 24px 0';
        title.style.textAlign = 'center';
        title.style.textShadow = '0 2px 4px rgba(0, 0, 0, 0.5)';

        const videoWrapper = document.createElement('div');
        videoWrapper.style.width = '100%';
        videoWrapper.style.position = 'relative';
        videoWrapper.style.paddingBottom = '56.25%';
        videoWrapper.style.height = '0';
        videoWrapper.style.borderRadius = '8px';
        videoWrapper.style.overflow = 'hidden';
        videoWrapper.style.boxShadow = '0 0 0 1px rgba(255, 255, 255, 0.05), 0 8px 20px rgba(0, 0, 0, 0.7)';

        const iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube.com/embed/yP-5uqYxNpc?si=_PkkwO9BVob3gcO1';
        iframe.title = 'YouTube video player';
        iframe.style.position = 'absolute';
        iframe.style.top = '0';
        iframe.style.left = '0';
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.border = '0';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.setAttribute('allowfullscreen', 'true');

        videoWrapper.appendChild(iframe);
        modal.appendChild(closeBtn);
        modal.appendChild(title);
        modal.appendChild(videoWrapper);
        backdrop.appendChild(modal);

        backdrop.onclick = (e) => {
            if (e.target === backdrop) backdrop.remove();
        };

        document.body.appendChild(backdrop);
    }

    function showNotification(message, isSuccess = true) {
        const oldNotification = document.getElementById('qol-slide-notification');
        if (oldNotification) oldNotification.remove();

        const notification = document.createElement('div');
        notification.id = 'qol-slide-notification';

        notification.style.position = 'fixed';
        notification.style.top = '-80px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%)';
        notification.style.minWidth = '320px';
        notification.style.padding = '14px 24px';
        notification.style.borderRadius = '0 0 12px 12px';
        notification.style.zIndex = '100000';
        notification.style.fontFamily = 'gg sans, Helvetica Neue, Helvetica, Arial, sans-serif';
        notification.style.fontSize = '14px';
        notification.style.fontWeight = '600';
        notification.style.textAlign = 'center';
        notification.style.display = 'flex';
        notification.style.alignItems = 'center';
        notification.style.justifyContent = 'center';

        notification.style.background = isSuccess
            ? 'linear-gradient(180deg, #0a1410 0%, #020504 100%)'
            : 'linear-gradient(180deg, #140d0d 0%, #050202 100%)';

        notification.style.border = isSuccess ? '1px solid #1f3d2b' : '1px solid #3d1f1f';
        notification.style.borderTop = 'none';
        notification.style.color = isSuccess ? '#23a55a' : '#f23f43';
        notification.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.6), inset 0 -1px 2px rgba(255, 255, 255, 0.05)';

        notification.style.transition = 'top 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        notification.innerText = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.top = '0px';
        }, 50);

        setTimeout(() => {
            notification.style.top = '-80px';
            setTimeout(() => {
                notification.remove();
            }, 400);
        }, 3200);
    }

    function showWelcomeShortcuts() {
        const id = 'qol-welcome-shortcuts';
        if (document.getElementById(id)) return;

        let timeLeft = 4;
        const banner = document.createElement('div');
        banner.id = id;
        banner.style.position = 'fixed';
        banner.style.top = '20px';
        banner.style.right = '20px';
        banner.style.width = '290px';
        banner.style.padding = '16px';
        banner.style.borderRadius = '12px';
        banner.style.background = 'rgba(10, 14, 23, 0.88)';
        banner.style.backdropFilter = 'blur(12px) saturate(160%)';
        banner.style.webkitBackdropFilter = 'blur(12px) saturate(160%)';
        banner.style.border = '1px solid rgba(255, 255, 255, 0.15)';
        banner.style.boxShadow = '0 16px 40px rgba(0, 0, 0, 0.65), inset 0 1px 1px rgba(255, 255, 255, 0.2)';
        banner.style.color = '#ffffff';
        banner.style.fontFamily = 'gg sans, Helvetica Neue, Helvetica, Arial, sans-serif';
        banner.style.zIndex = '100005';
        banner.style.opacity = '0';
        banner.style.transform = 'translateY(-20px)';
        banner.style.transition = 'opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';

        banner.innerHTML = `
            <div style="font-weight: 700; font-size: 13.5px; margin-bottom: 10px; color: #5865F2; display: flex; align-items: center; gap: 6px; text-transform: uppercase; letter-spacing: 0.5px;">
                ${ICON_KEYBOARD} Toolkit Hotkeys Loaded
            </div>
            <div style="font-size: 12px; line-height: 1.6; color: rgba(255,255,255,0.85);">
                <span style="background: rgba(255,255,255,0.15); padding: 1px 5px; border-radius: 4px; font-weight: 700; color: #fff;">Alt + W</span> Widget Menu / Tutorial<br>
                <span style="background: rgba(255,255,255,0.15); padding: 1px 5px; border-radius: 4px; font-weight: 700; color: #fff;">Alt + Z</span> Main Applications Hub<br>
                <span style="background: rgba(255,255,255,0.15); padding: 1px 5px; border-radius: 4px; font-weight: 700; color: #fff;">Alt + C</span> Fast Copy Client/Bot ID<br>
                <span style="background: rgba(255,255,255,0.15); padding: 1px 5px; border-radius: 4px; font-weight: 700; color: #fff;">Alt + T</span> Jump directly to Bot Token<br>
                <span style="background: rgba(255,255,255,0.15); padding: 1px 5px; border-radius: 4px; font-weight: 700; color: #fff;">Alt + Q</span> OAuth2 Copy Assist Sticky
            </div>
            <div id="qol-timer" style="margin-top: 12px; font-size: 10px; color: rgba(255,255,255,0.4); text-align: right; letter-spacing: 0.5px;">
                Closing in ${timeLeft}s...
            </div>
        `;

        document.body.appendChild(banner);

        setTimeout(() => {
            banner.style.opacity = '1';
            banner.style.transform = 'translateY(0)';
        }, 100);

        const timerElement = banner.querySelector('#qol-timer');
        const timerInterval = setInterval(() => {
            timeLeft--;
            if (timerElement) timerElement.innerText = `Closing in ${timeLeft}s...`;
            if (timeLeft <= 0) clearInterval(timerInterval);
        }, 1000);

        setTimeout(() => {
            banner.style.opacity = '0';
            banner.style.transform = 'translateY(-20px)';
            setTimeout(() => banner.remove(), 400);
        }, 4000);
    }

    const PUBLISH_REMINDER_INTERVAL_MS = 125670;
    const PUBLISH_REMINDER_VISIBLE_MS = 4000;

    function isOnApplicationPage() {
        return /\/developers\/applications\/\d+/.test(window.location.pathname);
    }

    function isPublishReminderDisabled() {
        return sessionStorage.getItem('qol-publish-reminder-off') === '1';
    }

    let publishReminderSnoozeUntil = 0;

    function snoozePublishReminder() {
        publishReminderSnoozeUntil = Date.now() + 60000;
    }

    function isPublishReminderSnoozed() {
        return Date.now() < publishReminderSnoozeUntil;
    }

    function highlightPublishButton() {
        const btn = Array.from(document.querySelectorAll('button')).find(b => /publish/i.test(b.textContent.trim()));
        if (!btn) {
            showNotification('⚠ Could not find the Publish button on this page.', false);
            return;
        }

        if (!document.getElementById('qol-publish-glow-style')) {
            const style = document.createElement('style');
            style.id = 'qol-publish-glow-style';
            style.textContent = `
                @keyframes qolPublishGlow {
                    0% { box-shadow: 0 0 0 0 rgba(88,101,242,0.7); }
                    70% { box-shadow: 0 0 0 16px rgba(88,101,242,0); }
                    100% { box-shadow: 0 0 0 0 rgba(88,101,242,0); }
                }
                @keyframes qolArrowBounce {
                    0%, 100% { transform: translateY(0); opacity: 0.5; }
                    50% { transform: translateY(-12px); opacity: 1; }
                }
                @keyframes qolArrowFlow {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
            `;
            document.head.appendChild(style);
        }

        btn.style.animation = 'qolPublishGlow 1s ease-in-out infinite';

        const rect = btn.getBoundingClientRect();
        const arrow = document.createElement('div');
        arrow.id = 'qol-publish-arrow';
        arrow.style.position = 'fixed';
        arrow.style.left = `${rect.left + rect.width / 2 - 16}px`;
        arrow.style.top = `${rect.bottom + 12}px`;
        arrow.style.width = '32px';
        arrow.style.height = '32px';
        arrow.style.zIndex = '100010';
        arrow.style.animation = 'qolArrowBounce 0.8s ease-in-out infinite';
        arrow.style.pointerEvents = 'none';
        arrow.innerHTML = `
            <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="qolArrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="#ED4245" />
                        <stop offset="50%" stop-color="#F23F43">
                            <animate attributeName="offset" values="30%;70%;30%" dur="1.6s" repeatCount="indefinite" />
                        </stop>
                        <stop offset="100%" stop-color="#A12D2F" />
                    </linearGradient>
                </defs>
                <path d="M16 29 L16 5 M6 17 L16 5 L26 17" fill="none" stroke="url(#qolArrowGrad)" stroke-width="4" stroke-linecap="square" stroke-linejoin="miter" />
            </svg>
        `;
        document.body.appendChild(arrow);

        setTimeout(() => {
            btn.style.animation = '';
            arrow.remove();
        }, 6000);
    }

    function dismissPublishReminder(toast) {
        if (!toast || toast.dataset.closing === '1') return;
        toast.dataset.closing = '1';
        clearInterval(Number(toast.dataset.timerId));
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 400);
    }

    function showPublishReminderToast() {
        const id = 'qol-publish-reminder';
        if (document.getElementById(id)) return;

        let timeLeft = Math.round(PUBLISH_REMINDER_VISIBLE_MS / 1000);
        const toast = document.createElement('div');
        toast.id = id;
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.left = '20px';
        toast.style.width = '270px';
        toast.style.padding = '14px 16px';
        toast.style.borderRadius = '12px';
        toast.style.background = 'rgba(10, 14, 23, 0.88)';
        toast.style.backdropFilter = 'blur(12px) saturate(160%)';
        toast.style.webkitBackdropFilter = 'blur(12px) saturate(160%)';
        toast.style.border = '1px solid rgba(255, 255, 255, 0.15)';
        toast.style.boxShadow = '0 16px 40px rgba(0, 0, 0, 0.65), inset 0 1px 1px rgba(255, 255, 255, 0.2)';
        toast.style.color = '#ffffff';
        toast.style.fontFamily = 'gg sans, Helvetica Neue, Helvetica, Arial, sans-serif';
        toast.style.zIndex = '100005';
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        toast.style.transition = 'opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        toast.style.cursor = 'pointer';

        toast.innerHTML = `
            <div style="font-weight: 700; font-size: 13px; margin-bottom: 4px; color: #faa61a; display: flex; align-items: center; gap: 6px;">
                ⓘ Did you publish the widget?
            </div>
            <div style="font-size: 11.5px; line-height: 1.4; color: rgba(255,255,255,0.75);">
                Click to dismiss, or head to Widget settings and hit Save Changes.
            </div>
            <div style="margin-top: 10px; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
                <button id="qol-publish-off" style="background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); color: rgba(255,255,255,0.65); font-size: 10px; font-weight: 600; padding: 4px 8px; border-radius: 5px; cursor: pointer; letter-spacing: 0.3px; transition: background 0.15s ease, color 0.15s ease;">
                    Turn off
                </button>
                <div id="qol-publish-timer" style="font-size: 10px; color: rgba(255,255,255,0.4); letter-spacing: 0.5px;">
                    Closing in ${timeLeft}s...
                </div>
            </div>
        `;

        toast.onclick = () => {
            dismissPublishReminder(toast);
            snoozePublishReminder();
            const appId = getAppId();
            if (!appId) return;
            const currentPath = window.location.pathname.replace(/\/$/, '');
            const widgetPath = `/developers/applications/${appId}/widget`;
            if (currentPath === widgetPath) {
                highlightPublishButton();
                return;
            }
            if (confirm('Any unsaved changes on this page will be lost if you leave. Continue to the widget page?')) {
                window.location.href = `https://discord.com${widgetPath}`;
            }
        };

        const offBtn = toast.querySelector('#qol-publish-off');
        offBtn.onmouseenter = () => {
            offBtn.style.background = 'rgba(242,63,67,0.18)';
            offBtn.style.borderColor = 'rgba(242,63,67,0.4)';
            offBtn.style.color = '#f23f43';
        };
        offBtn.onmouseleave = () => {
            offBtn.style.background = 'rgba(255,255,255,0.08)';
            offBtn.style.borderColor = 'rgba(255,255,255,0.15)';
            offBtn.style.color = 'rgba(255,255,255,0.65)';
        };
        offBtn.onclick = (e) => {
            e.stopPropagation();
            sessionStorage.setItem('qol-publish-reminder-off', '1');
            showNotification('✔ Publish reminders turned off for this session', true);
            dismissPublishReminder(toast);
        };

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        }, 50);

        const timerElement = toast.querySelector('#qol-publish-timer');
        const timerInterval = setInterval(() => {
            timeLeft--;
            if (timerElement) timerElement.innerText = `Closing in ${timeLeft}s...`;
            if (timeLeft <= 0) clearInterval(timerInterval);
        }, 1000);
        toast.dataset.timerId = timerInterval;

        setTimeout(() => dismissPublishReminder(toast), PUBLISH_REMINDER_VISIBLE_MS);
    }

    setInterval(() => {
        if (isOnApplicationPage() && !isPublishReminderDisabled() && !isPublishReminderSnoozed()) {
            showPublishReminderToast();
        }
    }, PUBLISH_REMINDER_INTERVAL_MS);

    const ICON_COPY = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
    const ICON_CHECK = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    const ICON_KEYBOARD = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"></rect><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 17h8"></path></svg>`;
    const ICON_PIN = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"></path><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"></path></svg>`;
    const ICON_LINK = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`;

    function buildAuthUrl(appId) {
        return `https://discord.com/oauth2/authorize?client_id=${appId}&response_type=token&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=sdk.social_layer_presence`;
    }

    function crtOffAndClose(note, backdrop) {
        if (backdrop.dataset.closing === '1') return;
        backdrop.dataset.closing = '1';

        note.style.transformOrigin = 'center';

        note.animate([
            { transform: 'rotate(-0.6deg) scale(1, 1)', filter: 'brightness(1) contrast(1)', opacity: 1, offset: 0 },
            { transform: 'rotate(0deg) scale(1.15, 0.02)', filter: 'brightness(2.5) contrast(1.8) saturate(0.2)', opacity: 1, offset: 0.45 },
            { transform: 'rotate(0deg) scale(0.02, 0.02)', filter: 'brightness(6) contrast(2) saturate(0)', opacity: 1, offset: 0.8 },
            { transform: 'rotate(0deg) scale(0, 0)', filter: 'brightness(12)', opacity: 0, offset: 1 }
        ], { duration: 450, easing: 'cubic-bezier(0.25, 1, 0.5, 1)', fill: 'forwards' });

        backdrop.animate([
            { opacity: 1 },
            { opacity: 0, offset: 0.85 },
            { opacity: 0, offset: 1 }
        ], {
            duration: 450, easing: 'ease-out', fill: 'forwards'
        }).onfinish = () => backdrop.remove();
    }

    function showStickyNote(text, appId) {
        const existing = document.getElementById('qol-sticky-note');
        if (existing) existing.remove();

        const backdrop = document.createElement('div');
        backdrop.id = 'qol-sticky-note';
        backdrop.style.position = 'fixed';
        backdrop.style.top = '0';
        backdrop.style.left = '0';
        backdrop.style.width = '100vw';
        backdrop.style.height = '100vh';
        backdrop.style.background = 'rgba(0, 0, 0, 0.55)';
        backdrop.style.backdropFilter = 'blur(6px)';
        backdrop.style.webkitBackdropFilter = 'blur(6px)';
        backdrop.style.display = 'flex';
        backdrop.style.justifyContent = 'center';
        backdrop.style.alignItems = 'center';
        backdrop.style.zIndex = '100001';
        backdrop.style.fontFamily = 'gg sans, Helvetica Neue, Helvetica, Arial, sans-serif';

        const note = document.createElement('div');
        note.style.position = 'relative';
        note.style.width = '360px';
        note.style.padding = '28px 22px 20px 22px';
        note.style.borderRadius = '12px';
        
        note.style.background = 'rgba(10, 14, 23, 0.45)'; 
        note.style.backdropFilter = 'blur(16px) saturate(180%)';
        note.style.webkitBackdropFilter = 'blur(16px) saturate(180%)';
        note.style.transform = 'rotate(-0.6deg)';
        note.style.boxShadow = '0 24px 50px rgba(0, 0, 0, 0.75), inset 0 1px 1px rgba(255, 255, 255, 0.25)';
        note.style.border = '1px solid rgba(255, 255, 255, 0.15)';

        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '&#x2715;';
        closeBtn.style.position = 'absolute';
        closeBtn.style.top = '10px';
        closeBtn.style.right = '12px';
        closeBtn.style.background = 'none';
        closeBtn.style.border = 'none';
        closeBtn.style.color = 'rgba(255,255,255,0.65)';
        closeBtn.style.fontSize = '16px';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.transition = 'color 0.15s ease, transform 0.15s ease';
        closeBtn.title = 'Close';
        closeBtn.onmouseenter = () => {
            closeBtn.style.color = '#ffffff';
            closeBtn.style.transform = 'scale(1.1) rotate(90deg)';
        };
        closeBtn.onmouseleave = () => {
            closeBtn.style.color = 'rgba(255,255,255,0.65)';
            closeBtn.style.transform = 'scale(1) rotate(0deg)';
        };
        closeBtn.onclick = () => crtOffAndClose(note, backdrop);
        note.appendChild(closeBtn);

        const title = document.createElement('div');
        title.style.display = 'flex';
        title.style.alignItems = 'center';
        title.style.gap = '8px';
        title.innerHTML = `${ICON_PIN} Redirect URI`;
        title.style.color = '#f5f5f5';
        title.style.fontSize = '16px';
        title.style.fontWeight = '700';
        title.style.marginBottom = '6px';
        title.style.textShadow = '0 1px 4px rgba(0,0,0,0.4)';
        note.appendChild(title);

        const subtitle = document.createElement('div');
        subtitle.innerText = 'Paste this into the redirect URI field, then hit Save Changes.';
        subtitle.style.color = 'rgba(255,255,255,0.7)';
        subtitle.style.fontSize = '12.5px';
        subtitle.style.lineHeight = '1.4';
        subtitle.style.marginBottom = '14px';
        subtitle.style.textShadow = '0 1px 2px rgba(0,0,0,0.3)';
        note.appendChild(subtitle);

        const uriRow = document.createElement('div');
        uriRow.style.display = 'flex';
        uriRow.style.alignItems = 'center';
        uriRow.style.gap = '8px';
        uriRow.style.background = 'rgba(255,255,255,0.06)';
        uriRow.style.border = '1px solid rgba(255,255,255,0.12)';
        uriRow.style.borderRadius = '6px';
        uriRow.style.padding = '10px 10px';

        const uriText = document.createElement('code');
        uriText.innerText = text;
        uriText.style.color = '#ffffff';
        uriText.style.fontSize = '12.5px';
        uriText.style.flex = '1';
        uriText.style.wordBreak = 'break-all';
        uriRow.appendChild(uriText);

        function makeCopyBtn(getValue) {
            const btn = document.createElement('button');
            btn.style.display = 'flex';
            btn.style.alignItems = 'center';
            btn.style.gap = '6px';
            btn.style.background = 'rgba(255,255,255,0.1)';
            btn.style.border = '1px solid rgba(255,255,255,0.2)';
            btn.style.color = '#ffffff';
            btn.style.fontSize = '12px';
            btn.style.fontWeight = '600';
            btn.style.padding = '7px 10px';
            btn.style.borderRadius = '5px';
            btn.style.cursor = 'pointer';
            btn.style.whiteSpace = 'nowrap';
            btn.style.transition = 'background 0.15s ease, border-color 0.15s ease';
            btn.innerHTML = `${ICON_COPY}<span>Copy</span>`;
            btn.onmouseenter = () => {
                btn.style.background = 'rgba(255,255,255,0.18)';
                btn.style.borderColor = 'rgba(255,255,255,0.3)';
            };
            btn.onmouseleave = () => {
                btn.style.background = 'rgba(255,255,255,0.1)';
                btn.style.borderColor = 'rgba(255,255,255,0.2)';
            };
            btn.onclick = () => {
                navigator.clipboard.writeText(getValue()).then(() => {
                    btn.innerHTML = `${ICON_CHECK}<span>Copied</span>`;
                    showNotification('✔ Copied to clipboard', true);
                    setTimeout(() => {
                        btn.innerHTML = `${ICON_COPY}<span>Copy</span>`;
                    }, 1500);
                }).catch(err => {
                    console.error('Failed to copy: ', err);
                    showNotification('✘ Could not copy, copy it manually', false);
                });
            };
            return btn;
        }

        uriRow.appendChild(makeCopyBtn(() => text));
        note.appendChild(uriRow);

        const scopeReminder = document.createElement('div');
        scopeReminder.innerText = '☑ Also check the "sdk.social_layer_presence" checkbox on this page.';
        scopeReminder.style.color = 'rgba(255,255,255,0.85)';
        scopeReminder.style.fontSize = '12px';
        scopeReminder.style.lineHeight = '1.4';
        scopeReminder.style.marginTop = '14px';
        scopeReminder.style.padding = '9px 10px';
        scopeReminder.style.background = 'rgba(255,255,255,0.06)';
        scopeReminder.style.border = '1px solid rgba(255,255,255,0.12)';
        scopeReminder.style.borderRadius = '6px';
        note.appendChild(scopeReminder);

        if (appId) {
            const authUrl = buildAuthUrl(appId);

            const authTitle = document.createElement('div');
            authTitle.style.display = 'flex';
            authTitle.style.alignItems = 'center';
            authTitle.style.gap = '8px';
            authTitle.innerHTML = `${ICON_LINK} Auth Link`;
            authTitle.style.color = '#f5f5f5';
            authTitle.style.fontSize = '14px';
            authTitle.style.fontWeight = '700';
            authTitle.style.marginTop = '16px';
            authTitle.style.marginBottom = '4px';
            authTitle.style.textShadow = '0 1px 3px rgba(0,0,0,0.4)';
            note.appendChild(authTitle);

            const authSubtitle = document.createElement('div');
            authSubtitle.innerText = 'Open this to authorize, response_type is set to token (highlighted below) instead of code, so the access token comes back directly in the URL, with no code exchange step needed.';
            authSubtitle.style.color = 'rgba(255,255,255,0.7)';
            authSubtitle.style.fontSize = '11.5px';
            authSubtitle.style.lineHeight = '1.4';
            authSubtitle.style.marginBottom = '10px';
            note.appendChild(authSubtitle);

            const authRow = document.createElement('div');
            authRow.style.display = 'flex';
            authRow.style.alignItems = 'flex-start';
            authRow.style.gap = '8px';
            authRow.style.background = 'rgba(255,255,255,0.06)';
            authRow.style.border = '1px solid rgba(255,255,255,0.12)';
            authRow.style.borderRadius = '6px';
            authRow.style.padding = '10px 10px';

            const authText = document.createElement('code');
            authText.style.color = '#ffffff';
            authText.style.fontSize = '11px';
            authText.style.lineHeight = '1.5';
            authText.style.flex = '1';
            authText.style.wordBreak = 'break-all';
            authText.innerHTML = authUrl.replace(
                'response_type=token',
                '<mark style="background:rgba(88,101,242,0.65);color:#ffffff;padding:1px 4px;border-radius:3px;font-weight:700;">response_type=token</mark>'
            );
            authRow.appendChild(authText);
            authRow.appendChild(makeCopyBtn(() => authUrl));
            note.appendChild(authRow);
        }

        const hint = document.createElement('div');
        hint.innerText = 'Add the redirect URI under OAuth2 → Redirects, or select it if it already exists.';
        hint.style.color = 'rgba(255,255,255,0.45)';
        hint.style.fontSize = '11px';
        hint.style.marginTop = '12px';
        note.appendChild(hint);

        backdrop.appendChild(note);
        backdrop.onclick = (e) => {
            if (e.target === backdrop) crtOffAndClose(note, backdrop);
        };

        document.body.appendChild(backdrop);
    }

    function getAppId() {
        const match = window.location.pathname.match(/\/applications\/(\d+)/);
        return match ? match[1] : null;
    }

    function executeOAuthAutomation() {
        if (!window.location.pathname.endsWith('/oauth2') && !window.location.pathname.endsWith('/oauth2/')) return;

        const getTextInputs = () => Array.from(document.querySelectorAll('input[type="text"]'));

        let inputs = getTextInputs();
        let hasTargetUri = inputs.some(input => input.value.trim() === 'https://discord.com/');

        if (!hasTargetUri) {
            const targetInput = inputs.find(input => input.value.trim() === '');

            if (targetInput) {
                setReactInputValue(targetInput, 'https://discord.com/');
            } else {
                const addBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim().toLowerCase() === 'add another');
                if (addBtn) {
                    addBtn.click();
                    setTimeout(() => {
                        const updatedInputs = getTextInputs();
                        const newTarget = updatedInputs[updatedInputs.length - 1];
                        if (newTarget) setReactInputValue(newTarget, 'https://discord.com/');
                    }, 100);
                }
            }
        }

        const checkboxes = document.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(cb => {
            const labelText = getIsolatedCheckboxLabel(cb);
            if (labelText === 'sdk.social_layer_presence' && !cb.checked) {
                cb.click();
            }
        });

        setTimeout(() => {
            const dropdownHeaders = Array.from(document.querySelectorAll('div')).find(el =>
                el.textContent.trim() === 'Select redirect URI'
            );

            const dropdownBox = dropdownHeaders
                ? (dropdownHeaders.nextElementSibling?.querySelector('[class*="select"], div[role="button"]')
                    || dropdownHeaders.parentElement?.querySelector('[class*="select"], div[role="button"]'))
                : document.querySelector('[class*="select"]');

            if (dropdownBox && dropdownBox.textContent.trim().toLowerCase() === 'select') {
                dropdownBox.click();

                setTimeout(() => {
                    const options = Array.from(document.querySelectorAll('div, span')).filter(el =>
                        el.textContent.trim() === 'https://discord.com/' && el.children.length === 0
                    );
                    const specificOption = options.find(el => el.offsetHeight > 0); 
                    if (specificOption) {
                        specificOption.click();
                    }
                }, 150);
            }
        }, 200);
    }

    function getIsolatedCheckboxLabel(cb) {
        let el = cb.parentElement;
        while (el && el !== document.body) {
            if (el.querySelectorAll('input[type="checkbox"]').length === 1) {
                return el.textContent.trim();
            }
            el = el.parentElement;
        }
        return cb.parentElement ? cb.parentElement.textContent.trim() : '';
    }

    function setReactInputValue(input, value) {
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        nativeInputValueSetter.call(input, value);
        const inputEvent = new Event('input', { bubbles: true });
        input.dispatchEvent(inputEvent);
    }

    if (sessionStorage.getItem('qol-pending-stickynote') === '1') {
        sessionStorage.removeItem('qol-pending-stickynote');
        const path = window.location.pathname;
        if (path.endsWith('/oauth2') || path.endsWith('/oauth2/')) {
            setTimeout(() => showStickyNote(REDIRECT_URI, getAppId()), 700);
        }
    }

    window.addEventListener('keydown', (event) => {
        const key = event.key.toLowerCase();
        const currentPath = window.location.pathname;

        if (event.altKey && ['w', 'c', 't'].includes(key)) {
            executeOAuthAutomation();
        }

        if (event.altKey && key === 'w') {
            event.preventDefault();
            const appId = getAppId();
            if (appId) {
                if (currentPath.endsWith('/widget') || currentPath.endsWith('/widget/')) {
                    showNotification('ℹ You are already viewing the widget tab.', true);
                } else {
                    window.location.href = `https://discord.com/developers/applications/${appId}/widget`;
                }
            } else if (currentPath.startsWith('/developers/applications')) {
                showTutorialModal();
            }
        }

        if (event.altKey && key === 'z') {
            const activeEl = document.activeElement;
            const isTyping = activeEl && (
                activeEl.tagName === 'INPUT' || 
                activeEl.tagName === 'TEXTAREA' || 
                activeEl.isContentEditable
            );

            if (!isTyping) {
                event.preventDefault();
                window.location.href = 'https://discord.com/developers/applications';
            }
        }

        if (event.altKey && key === 'c') {
            event.preventDefault();
            const appId = getAppId();
            if (appId) {
                navigator.clipboard.writeText(appId).then(() => {
                    showNotification(`✔ Copied Bot ID: ${appId}`, true);
                }).catch(err => {
                    console.error('Failed to copy ID: ', err);
                });
            } else {
                showNotification('⚠ Select an application first to copy its Client ID.', false);
            }
        }

        if (event.altKey && key === 't') {
            event.preventDefault();
            const appId = getAppId();
            if (appId) {
                if (currentPath.endsWith('/bot') || currentPath.endsWith('/bot/')) {
                    showNotification('⬇ Already here! Scroll down to find your bot token.', false);
                } else {
                    showNotification('⬇ Redirecting! Scroll down to find your bot token.', false);
                    setTimeout(() => {
                        window.location.href = `https://discord.com/developers/applications/${appId}/bot`;
                    }, 400);
                }
            } else {
                showNotification('⚠ Open an application first to access its Bot settings.', false);
            }
        }

        if (event.altKey && key === 'q') {
            event.preventDefault();
            const appId = getAppId();
            if (!appId) {
                if (currentPath.startsWith('/developers/applications')) {
                    showNotification('⚠ Open an application first.', false);
                }
                return;
            }

            const targetPath = `/developers/applications/${appId}/oauth2`;
            const onOAuthPage = currentPath.replace(/\/$/, '') === targetPath;

            if (onOAuthPage) {
                showStickyNote(REDIRECT_URI, appId);
            } else {
                sessionStorage.setItem('qol-pending-stickynote', '1');
                window.location.href = `https://discord.com${targetPath}`;
            }
        }
    });

    showWelcomeShortcuts();
})();
