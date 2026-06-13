import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureMsiManagedidentityApi implements ICredentialType {
        name = 'N8nDevAzureMsiManagedidentityApi';

        displayName = 'Azure Msi Managedidentity API';

        icon: Icon = { light: 'file:../nodes/AzureMsiManagedidentity/azure-msi-managedidentity.png', dark: 'file:../nodes/AzureMsiManagedidentity/azure-msi-managedidentity.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Msi Managedidentity API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
