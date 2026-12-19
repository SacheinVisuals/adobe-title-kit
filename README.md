# Adobe Title Kit

Turn one tab-separated list into matching lower thirds for interviews, school news or event coverage. Each speaker gets a transparent 1920 × 1080 Photoshop document or a six-second After Effects composition at 30 fps. Names and roles stay editable.

## Try the two sample speakers

1. Download and extract the repository. Keep the sample speakers.tsv handy.
2. In desktop Photoshop choose **File → Scripts → Browse…** and open **Titles-PS.jsx**. Select **speakers.tsv** when prompted. Save each new document as a PSD for future edits or export a transparent PNG for your video editor.
3. In desktop After Effects open a project. Choose **File → Scripts → Run Script File…** and open **Titles-AE.jsx**. Pick the same list. Preview from the beginning to see the entrance. Drag each title composition above its footage and save the project.

Run either script independently. No plugins required. Neither script saves or overwrites files. Repeating a run creates new items. AE also adds solid sources. Use Undo immediately after a batch to remove it.

## Make your own list

Copy speakers.tsv and open the copy in a spreadsheet. Keep Name and Role as the two headers, in that order. Use one speaker per row, with 1–20 rows. Export as UTF-8 tab-separated text. Avoid tabs, quotes or line breaks inside cells. Keep real speaker lists private.

The scripts shrink wide text to fit. Check long names for readability. Both apps use their own default font, so set the same font manually for an exact match. Change the panel and accent colours in makeTitle in both scripts to customise the design.

## Testing and feedback

Run `node test.js` from this folder to check sample input, cancellation, validation, layer text and animation calls with simulated hosts. Node is only needed for the tests. Desktop compatibility and rendering are unverified.

For a manual check, verify both sample names, edit the Role layer, toggle the panel, and scrub through 0, 1 and 5.9 seconds in AE. Report issues with the app version, operating system, error line and a fictional sample row.

MIT licensed. Independent project, unaffiliated with Adobe.
