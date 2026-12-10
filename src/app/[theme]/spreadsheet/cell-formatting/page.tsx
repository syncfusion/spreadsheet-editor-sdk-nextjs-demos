'use client';
import { SpreadsheetComponent, SheetModel, RowModel, CellRenderEventArgs } from '@syncfusion/ej2-react-spreadsheet';
import { orderDetails } from '../data';
import '../spreadsheet.css';

/**
 * Cell Formatting sample
 */

function CellFormatting() {
    let spreadsheet: SpreadsheetComponent;
    const rows: RowModel[] = [
        {
            height: 36,
            //Applying cell formatting through cell binding
            cells: [{ style: { textAlign: 'right' } }, { style: { textIndent: '2pt' } }, { style: { textAlign: 'center' } }, { style: { textAlign: 'right' } },
            { style: { textIndent: '2pt' } }, { index: 6, style: { textAlign: 'right' } },
            { index: 8, style: { textAlign: 'center' } }, { index: 9, style: { textAlign: 'right' } }]
        },
        { height: 42 }, { height: 42 }, { height: 42 }, { height: 42 }, { height: 42 },
        { height: 42 }, { height: 42 }, { height: 42 }, { height: 42 }, { height: 42 }, { height: 42 }, { height: 42 }, { height: 42 },
        { height: 42 }, { height: 42 }];

    const sheetSettings: SheetModel[] = [{
        name: 'Order Details',
        ranges: [{ dataSource: orderDetails }],
        columns: [{ width: 80 }, { width: 130 }, { width: 180 }, { width: 90 }, { width: 160 }, { width: 80 },
        { width: 100 }, { width: 130 }, { width: 80 }],
        rows: rows,
        showGridLines: false
    }];

    function createdHandler(): void {
        // Temporarily suspends UI rendering to batch model updates for better performance.
        spreadsheet.suspendRefresh();
        //Applying cell formatting dynamically using cellFormat method.
        spreadsheet.cellFormat({ fontWeight: 'bold', backgroundColor: '#4b5366', color: '#ffffff', fontSize: '12pt' }, 'A1:J1');
        spreadsheet.cellFormat({ fontWeight: 'bold', textIndent: '2pt' }, 'B2:B16');
        spreadsheet.cellFormat({ fontStyle: 'italic', textIndent: '2pt' }, 'E2:E16');
        spreadsheet.cellFormat({ textIndent: '2pt' }, 'F1:F16');
        spreadsheet.cellFormat({ textIndent: '2pt' }, 'G1:G16');
        spreadsheet.cellFormat({ textAlign: 'center', fontWeight: 'bold' }, 'I2:I16');
        spreadsheet.cellFormat({ fontFamily: 'Helvetica New', verticalAlign: 'middle' }, 'A1:J16');
        //Applying border to a range
        spreadsheet.setBorder({ border: '1px solid #e0e0e0' }, 'A1:J16', 'Outer');
        spreadsheet.setBorder({ border: '1px solid #e0e0e0' }, 'A2:J15', 'Horizontal');
        // Applying a short date format to a range.
        spreadsheet.numberFormat('m/d/yyyy', 'D2:D16');
        // Applying currency format to a range.
        spreadsheet.numberFormat('$#,##0.00', 'J2:J16');
        // Applying subscript and superscript format.
        spreadsheet.updateCell({ richText: [
            { text: 'Mineral Water H' },
            { text: '2', style: { verticalAlign: 'sub' } },
            { text: 'O' }
        ] }, 'C2');
        spreadsheet.updateCell({ richText: [
            { text: 'Energy Supplement C' },
            { text: '6', style: { verticalAlign: 'sub' } },
            { text: 'H' },
            { text: '12', style: { verticalAlign: 'sub' } },
            { text: 'O' },
            { text: '6', style: { verticalAlign: 'sub' } }
        ] }, 'C4');
        spreadsheet.updateCell({ richText: [
            { text: 'Refrigerant Gas CO' },
            { text: '2', style: { verticalAlign: 'sub' } }
        ] }, 'C6');
        spreadsheet.updateCell({ richText: [
            { text: 'Water Purifier H' },
            { text: '2', style: { verticalAlign: 'sub' } },
            { text: 'O System' }
        ] }, 'C10');
        spreadsheet.updateCell({ richText: [
            { text: 'n' },
            { text: 'o', style: { verticalAlign: 'super' } },
            { text: ' 59 rue de l Abbaye' }
        ] }, 'E2');
        spreadsheet.updateCell({ richText: [
            { text: '2' },
            { text: 'e', style: { verticalAlign: 'super' } },
            { text: ' rue du Commerce' }
        ] }, 'E5');
        spreadsheet.updateCell({ richText: [
            { text: '22' },
            { text: 'nd', style: { verticalAlign: 'super' } },
            { text: ' Carrera con Ave. Carlos Soublette' }
        ] }, 'E11');
        spreadsheet.updateCell({ richText: [
            { text: '6' },
            { text: 'th', style: { verticalAlign: 'super' } },
            { text: ' street, Kirchgasse' }
        ] }, 'E12');
        spreadsheet.updateCell({ richText: [
            { text: '101 4' },
            { text: 'th', style: { verticalAlign: 'super' } },
            { text: ' Street, San Francisco' }
        ] }, 'E16');
        spreadsheet.updateCell({
            richText: [{ text: 'Order Summary: ', style: { fontWeight: 'bold', fontFamily: 'Helvetica New' } }, {
                text: ['Customer orders from multiple countries are recorded in this report,',
                    'including product information, order dates, shipping addresses, delivery status,',
                    'processing updates, order remarks, and freight charges. The data provides a',
                    'consolidated view of order fulfillment activities, helping track shipment progress,',
                    'monitor customer deliveries, and review logistics information associated with',
                    'each transaction.'].join(' ')
            }], style: { textAlign: 'justify', backgroundColor: '#F3F2FF', fontFamily: 'Helvetica New' }, rowSpan: 3, colSpan: 10
        }, 'A18');
        // Resumes rendering and applies all queued UI updates at once.
        spreadsheet.resumeRefresh();
    }

    function beforeCellRender(args: CellRenderEventArgs): void {
        if (spreadsheet.sheets[spreadsheet.activeSheetIndex].name === 'Order Details' && !spreadsheet.isOpen) {
            if (args.cell && args.cell.value) {
                //Applying cell formatting before rendering the particular cell.
                switch (args.cell.value) {
                    case 'Delivered':
                        spreadsheet.cellFormat({ color: '#10c469', textDecoration: 'line-through' }, args.address);
                        break;
                    case 'Shipped':
                        spreadsheet.cellFormat({ color: '#62c9e8' }, args.address);
                        break;
                    case 'Pending':
                        spreadsheet.cellFormat({ color: '#FFC107', textDecoration: 'underline' }, args.address);
                        break;
                    case 'Cancelled':
                        spreadsheet.cellFormat({ color: '#ff5b5b' }, args.address);
                        break;
                }
            }
        }
    }

    return (
        <div className='control-pane'>
            <div className='control-section spreadsheet-control'>
                <SpreadsheetComponent showRibbon={false} showFormulaBar={false} sheets={sheetSettings}
                    ref={(ssObj) => { spreadsheet = ssObj }} created={createdHandler.bind(this)}
                    beforeCellRender={beforeCellRender.bind(this)} >
                </SpreadsheetComponent>
            </div>
            <div id="action-description">
                <p>
                    This sample demonstrates the <a target="_blank" href="https://help.syncfusion.com/document-processing/excel/spreadsheet/overview">Spreadsheet</a> cell formatting feature by applying different styles to a range of cells.
                </p>
            </div>
            <div id="description">
                <p>
                    Cell formatting allows you to highlight cell data that appears in the Spreadsheet. It can be enabled
                    or disabled using the <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/#allowcellformatting">allowCellFormatting</a> property.
                </p>
                <p>
                    In this sample, gridlines are hidden using the showGridLines property and the styles are
                    applied using the <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/cellmodel#style">style</a> property
                    and <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/#cellformat">cellFormat</a> method.
                </p>
                <p>
                    Additionally, <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/#richtext">rich text</a> formatting
                    like subscript and superscript are applied to emphasize parts of the data, with justify text alignment further improving readability and presentation.
                </p>
                <p>
                    To improve performance, <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/index-default#suspendrefresh">suspendRefresh</a> method
                    is invoked before applying formatting, which temporarily pauses UI rendering while updates are made.
                    After all formatting is completed, <a target="_blank" href="https://ej2.syncfusion.com/documentation/api/spreadsheet/index-default#resumerefresh">resumeRefresh</a> method
                    is invoked to render all changes at once, ensuring smoother performance.
                </p>
                <p>
                    More information about <code>cell formatting</code> can be found in this
                    <a target="_blank" href="https://ej2.syncfusion.com/react/documentation/spreadsheet/formatting/#text-and-cell-formatting"> documentation</a> section.
                </p>
                <p>
                    Looking for the full Next.js Spreadsheet Editor overview, features, pricing, and documentation? Visit the
                    <a target="_blank" href="https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor">Next.js Spreadsheet Editor</a> page.
                </p>
            </div>
        </div>
    )
}
export default CellFormatting;