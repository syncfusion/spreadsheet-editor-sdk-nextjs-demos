# Spreadsheet Next.js Sample Browser

## Overview
A Next.js Sample Browser for the Spreadsheet component, demonstrating seamless integration and compatibility of the Syncfusion React Spreadsheet component with the Next.js framework. The sample browser showcases various features of the Spreadsheet component, such as data management, formulas, cell formatting, and data visualization, in a Next.js environment with server-side rendering and static site generation capabilities.

To create a new Next.js application with  Spreadsheet, refer to the [Syncfusion Next.js Getting Started Documentation](https://help.syncfusion.com/document-processing/excel/spreadsheet/react/nextjs-getting-started).

## Prerequisites
- **Node.js**: Version 18.17 or later.
- **Operating Systems**: Compatible with macOS, Windows, and Linux.

## Installation
To set up the project, install all dependent packages using the following command:

```bash
npm install
```

## Running the Sample Browser

### Development Mode
Run the sample browser in development mode with hot-reloading for seamless development:

```bash
npm run dev
```

> Note: If you add new samples or components, rerun this command to regenerate locale and sample configurations.

### Production Mode
To build and run the sample browser in production mode for optimized performance:

```bash
npm run build
npm run start
```

> Note: After making changes to sample files, rerun the above commands to reflect the updates.

## Sample Configuration

### Adding Spreadsheet Samples
The sample browser uses the Next.js [app router](https://nextjs.org/docs/app/building-your-application/routing/defining-routes) for navigation. To add a new Spreadsheet sample:

1. Create a folder for the Spreadsheet component in `src/app/[theme]/`, e.g., `src/app/[theme]/spreadsheet/`.
2. Inside the `spreadsheet` folder, create a subfolder for each sample, e.g., `default`, `formulas`, or `conditional-formatting`.
3. Add a `page.tsx` file in each sample folder to define the sample component.

Example structure:
```
src
└── app
    └── [theme]
        └── spreadsheet
            └── default
                └── page.tsx
            └── formulas
                └── page.tsx
```

> Note: Avoid using whitespace in folder names; use hyphens (`-`) instead.

### Writing Sample Code
Each sample's `page.tsx` file should include:

- The `use client` directive for client-side rendering.
- A `control-section` div wrapping the Spreadsheet component.
- A `description` div with the sample's description.

Example `page.tsx`:
```javascript
'use client';
import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';

const Default = () => {
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <SpreadsheetComponent />
      </div>
      <div id='description'>
        This sample demonstrates the default rendering of the Syncfusion Spreadsheet component in a Next.js application.
      </div>
    </div>
  );
};
export default Default;
```

Refer to the [default sample](https://gitea.syncfusion.com/essential-studio/ej2-spreadsheet-react-nextjs-samples/src/branch/development/src/app/%5Btheme%5D/spreadsheet/default/page.tsx) for an example.

### Configuring Sample List
Create a `config.tsx` file in the `src/app/[theme]/spreadsheet/` folder to define the sample order:

```javascript
export const SpreadsheetSampleOrder: Object = [
  {
    'path': 'spreadsheet/default',
    'component': 'Default',
    'name': 'Default Functionalities',
    'order': '01',
    'description': 'This demo showcases the default rendering of the Spreadsheet component.',
    'category': 'Spreadsheet',
    'api': '{"SpreadsheetComponent":["sheets","dataSource"]}'
  },
  {
    'path': 'spreadsheet/formulas',
    'component': 'Formulas',
    'name': 'Formulas',
    'order': '02',
    'description': 'This demo demonstrates formula support in the Spreadsheet.',
    'category': 'Spreadsheet'
  }
];
```

### Adding Dependencies
Add the Spreadsheet dependency to `package.json`:

```json
"dependencies": {
  "@syncfusion/ej2-react-spreadsheet": "*"
}
```

> The `*` ensures the latest version of the package is installed.

### Adding Images
Place images in the `public/images/spreadsheet/` folder. Use the Next.js `Image` component to render them:

```javascript
import Image from 'next/image';
import { base_path } from '@/common/utils';

function Default() {
  return (
    <div>
      <Image src={`${base_path}/images/spreadsheet/spreadsheet-overview.png`} alt="Spreadsheet Overview" width={500} height={300} />
    </div>
  );
}
```

Alternatively, import images directly without specifying dimensions:

```javascript
import Image from 'next/image';
import spreadsheetImage from '@/images/spreadsheet/spreadsheet-overview.png';

function Default() {
  return (
    <div>
      <Image src={spreadsheetImage} alt="Spreadsheet Overview" />
    </div>
  );
}
```
## License

Syncfusion<sup>&reg;</sup> React Spreadsheet with Next.js framework is available under the Syncfusion<sup>&reg;</sup> Document Processing<sup>&reg;</sup> program, and can be licensed either under the Syncfusion<sup>&reg;</sup> Community License Program or the Syncfusion<sup>&reg;</sup> commercial license.

To be qualified for the Syncfusion<sup>&reg;</sup> Community License Program you must have a gross revenue of less than one (1) million U.S. dollars (USD 1,000,000.00) per year and have less than five (5) developers in your organization, and agree to be bound by Syncfusion<sup>&reg;</sup> terms and conditions.

Customers who do not qualify for the community license can contact sales@syncfusion.com for commercial licensing options.

You may not use this product without first purchasing a Community License or a Commercial License, as well as agreeing to and complying with Syncfusion<sup>&reg;</sup> license terms and conditions.

The Syncfusion<sup>&reg;</sup> license that contains the terms and conditions can be found at
[https://www.syncfusion.com/content/downloads/syncfusion_license.pdf](https://www.syncfusion.com/content/downloads/syncfusion_license.pdf)

## Support and Feedback

- For queries, reach out to our [Syncfusion Support Team](https://www.syncfusion.com/support/directtrac/incidents/newincident) or post in the [Syncfusion Community Forums](https://www.syncfusion.com/forums).

- To renew your subscription, visit [Syncfusion Sales](https://www.syncfusion.com/sales/products) or contact our sales team at <salessupport@syncfusion.com>.
