import AssetsController from 'src/app/http/controllers/AssetsController'
import HoldersController from 'src/app/http/controllers/HoldersController'
import { Router } from '@arkstack/driver-express'
import TomlController from 'src/app/http/controllers/TomlController'
import WebhooksController from 'src/app/http/controllers/WebhooksController'
import { auth } from '@arkstack/driver-express/middlewares'

// Public routes
Router.post('/webhooks/kyc', [WebhooksController, 'kyc'])

// Authenticated API routes
Router.group('', () => {
    Router.apiResource('/assets', AssetsController)

    Router.get('/assets/:code/holders', [HoldersController, 'index'])
    Router.post('/assets/:code/holders/:address/approve', [HoldersController, 'approve'])
    Router.post('/assets/:code/holders/:address/revoke', [HoldersController, 'revoke'])
    Router.post('/assets/:code/holders/:address/freeze', [HoldersController, 'freeze'])
    Router.post('/assets/:code/holders/bulk-approve', [HoldersController, 'bulkApprove'])

    Router.post('/toml/generate', [TomlController, 'generate'])
    Router.get('/toml/preview', [TomlController, 'preview'])
}, [auth])
