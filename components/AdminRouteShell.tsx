'use client';

import { useEffect, type ReactNode } from 'react';

export default function AdminRouteShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.body.classList.add('bb-admin-screen');
    return () => document.body.classList.remove('bb-admin-screen');
  }, []);

  return (
    <div className="bb-admin-route" dir="rtl">
      {children}
      <style jsx global>{`
        body:has(.bb-admin-route) .store-utility-bar,
        body:has(.bb-admin-route) .site-header,
        body:has(.bb-admin-route) .store-category-bar,
        body:has(.bb-admin-route) .store-site-footer,
        body:has(.bb-admin-route) .mobile-bottom-nav,
        body:has(.bb-admin-route) .whatsapp-support-wrap,
        body.bb-admin-screen .store-utility-bar,
        body.bb-admin-screen .site-header,
        body.bb-admin-screen .store-category-bar,
        body.bb-admin-screen .store-site-footer,
        body.bb-admin-screen .mobile-bottom-nav,
        body.bb-admin-screen .whatsapp-support-wrap {
          display: none !important;
        }
        body:has(.bb-admin-route) .mobile-app-shell,
        body.bb-admin-screen .mobile-app-shell {
          min-height: 100vh;
          padding-bottom: 0 !important;
          background: #f2faff;
        }
        body.bb-admin-screen {
          background: #f2faff;
          color: #23465a;
        }
        .bb-admin-route {
          min-height: 100vh;
          padding: 1px 0;
          background: linear-gradient(180deg, #f8fcff 0%, #eaf6ff 100%);
          color: #23465a;
        }
        .bb-admin-route button,
        .bb-admin-route input,
        .bb-admin-route select {
          accent-color: #55add8;
        }
        .bb-admin-route button:focus-visible,
        .bb-admin-route input:focus-visible {
          outline: 2px solid #55add8;
          outline-offset: 2px;
        }
        @media (max-width: 600px) {
          .bb-admin-route { padding-top: 0; }
        }
      `}</style>
    </div>
  );
}
