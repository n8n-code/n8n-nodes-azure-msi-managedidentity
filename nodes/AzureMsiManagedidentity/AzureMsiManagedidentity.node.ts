import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureMsiManagedidentity implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Msi Managedidentity',
                name: 'N8nDevAzureMsiManagedidentity',
                icon: { light: 'file:./azure-msi-managedidentity.png', dark: 'file:./azure-msi-managedidentity.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Managed Service Identity Client.',
                defaults: { name: 'Azure Msi Managedidentity' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureMsiManagedidentityApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
