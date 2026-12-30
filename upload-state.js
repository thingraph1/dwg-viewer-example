// Shared empty, loading and recoverable error states for local-file viewer examples.
export function mountUploadState(uploader, { kind, sample, formats }) {
    const viewport = document.querySelector('.demo-viewport');
    const panel = document.createElement('section');
    panel.className = 'demo-empty card';
    const title = document.createElement('h2');
    title.textContent = `Open a ${kind}`;
    const description = document.createElement('p');
    description.textContent = `${formats}. Files are processed on your device.`;
    const status = document.createElement('p');
    status.className = 'demo-empty__status';
    status.setAttribute('role', 'status');
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'tg-btn tg-btn--primary';
    open.textContent = 'Choose a local file';
    open.addEventListener('click', () => uploader.openFileBrowserToUpload());
    const example = document.createElement('a');
    example.href = sample;
    example.className = 'tg-btn';
    example.textContent = 'Try a sample';
    const help = document.createElement('a');
    help.href = 'https://docs.thingraph.site/guide/troubleshooting';
    help.className = 'demo-empty__help';
    help.textContent = 'Loading help';
    panel.append(title, description, status, open, example, help);
    viewport.appendChild(panel);
    const overlay = viewport.querySelector('.upload-overlay');
    const previous = { start: uploader.onStart, success: uploader.onSuccess, error: uploader.onError };
    let pending = 0;
    let failed = false;
    let lastError = '';
    let hasOpened = false;
    const syncIdleChrome = () => {
        // Empty-state card owns the CTA; the top Open button appears only after a drawing is on screen.
        if (overlay) {
            overlay.hidden = !hasOpened;
        }
    };
    syncIdleChrome();
    uploader.onStart = event => {
        if (pending === 0) {
            failed = false;
            lastError = '';
        }
        pending++;
        // Keep the centered viewer progress display unobstructed during loading.
        panel.hidden = true;
        if (!failed) {
            status.textContent = `Opening ${event.fileName}…`;
        }
        open.disabled = true;
        previous.start?.(event);
    };
    uploader.onSuccess = event => {
        pending = Math.max(0, pending - 1);
        if (pending === 0) {
            if (failed) {
                status.textContent = lastError;
            } else {
                hasOpened = true;
                status.textContent = '';
            }
        }
        panel.hidden = pending > 0 || !failed;
        open.disabled = pending > 0;
        syncIdleChrome();
        previous.success?.(event);
    };
    uploader.onError = event => {
        pending = Math.max(0, pending - 1);
        failed = true;
        lastError = `Could not open ${event.fileName}. ${String(event.error || 'Check the file and runtime resources, then try again.')}`;
        panel.hidden = pending > 0;
        status.textContent = lastError;
        open.textContent = 'Choose another file';
        open.disabled = pending > 0;
        syncIdleChrome();
        previous.error?.(event);
    };
}
