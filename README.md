# Ratio Resize

A small, local Gugu desktop App. Enter the original width and height plus a target width in pixels, then choose **Calculate height**. The result also shows the new width as a percentage of the original. After the first calculation, the result updates as you type.

Height = round(original height × target width ÷ original width).

Positive decimal dimensions are accepted. Missing, nonnumeric, zero, negative, or excessively large values show a clear message. A height that rounds to zero is flagged. Clear resets the form.

All calculation happens in the page on this device. No network permissions, external dependencies, telemetry, uploads, or persistent input storage.

## Editable source

- main.html: accessible form and result
- app.js: validation and calculation
- styles.css: layout using Gugu's native theme
- manifest.json: desktop App registration

Edit this source folder, then use Gugu app_install with source_dir pointing here to update the installed copy. Check ratio-resize.main using app_check after installation. Do not edit the installed bundle directly.

Example: 1440 × 900 at target width 736 yields 736 × 460 px.
