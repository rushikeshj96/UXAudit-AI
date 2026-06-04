import { Router, Request, Response } from 'express';

const router: Router = Router();

// Clerk User Webhook Sync Endpoint
// Documentation: https://clerk.com/docs/integrations/webhooks/sync-data
router.post('/clerk', async (req: Request, res: Response) => {
  try {
    // In production, you must verify the Svix signature here.
    // For now, this is the boilerplate to catch the payload.
    const payload = req.body;
    
    console.log('Received Clerk Webhook event:', payload.type);

    if (payload.type === 'user.created') {
      const { id, email_addresses, first_name, last_name, image_url } = payload.data;
      
      // TODO: Use Prisma to insert user into the database
      // await prisma.user.create({ ... })
      console.log(`User created: ${id} - ${email_addresses[0]?.email_address}`);
    }

    if (payload.type === 'user.updated') {
      // TODO: Handle user updates
    }

    if (payload.type === 'user.deleted') {
      // TODO: Handle user soft deletes
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(400).json({ success: false, message: 'Webhook processing failed' });
  }
});

export default router;
