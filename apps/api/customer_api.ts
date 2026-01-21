import { PrismaClient } from '@prisma/client';
import express, { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

const router = express.Router();
const prisma = new PrismaClient();

/**
 * Zod schemas for customer validation
 */
const CreateCustomerSchema = z.object({
  email: z.string().email('Invalid email address'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
});

const UpdateCustomerSchema = CreateCustomerSchema.partial();

const CustomerIdSchema = z.object({
  id: z.string().uuid('Invalid customer ID'),
});

type CreateCustomerInput = z.infer<typeof CreateCustomerSchema>;
type UpdateCustomerInput = z.infer<typeof UpdateCustomerSchema>;

/**
 * Error handling middleware
 */
const handleError = (error: unknown, res: Response) => {
  if (error instanceof z.ZodError) {
    return res.status(400).json({
      error: 'Validation failed',
      details: error.errors,
    });
  }

  if (error instanceof Error) {
    return res.status(500).json({
      error: error.message,
    });
  }

  return res.status(500).json({
    error: 'An unexpected error occurred',
  });
};

/**
 * CREATE: Add a new customer
 * POST /customers
 */
router.post('/', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const data = CreateCustomerSchema.parse(req.body);

    const customer = await prisma.customer.create({
      data,
    });

    res.status(201).json({
      message: 'Customer created successfully',
      data: customer,
    });
  } catch (error) {
    handleError(error, res);
  }
});

/**
 * READ: Get all customers with optional pagination
 * GET /customers?page=1&limit=10
 */
router.get('/', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const [customers, total] = await Promise.all([
      prisma.customer.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.customer.count(),
    ]);

    res.status(200).json({
      data: customers,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    handleError(error, res);
  }
});

/**
 * READ: Get a specific customer by ID
 * GET /customers/:id
 */
router.get('/:id', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = CustomerIdSchema.parse(req.params);

    const customer = await prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      res.status(404).json({
        error: 'Customer not found',
      });
      return;
    }

    res.status(200).json({
      data: customer,
    });
  } catch (error) {
    handleError(error, res);
  }
});

/**
 * UPDATE: Update a customer
 * PUT /customers/:id
 */
router.put('/:id', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = CustomerIdSchema.parse(req.params);
    const data = UpdateCustomerSchema.parse(req.body);

    const customer = await prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      res.status(404).json({
        error: 'Customer not found',
      });
      return;
    }

    const updatedCustomer = await prisma.customer.update({
      where: { id },
      data,
    });

    res.status(200).json({
      message: 'Customer updated successfully',
      data: updatedCustomer,
    });
  } catch (error) {
    handleError(error, res);
  }
});

/**
 * DELETE: Delete a customer
 * DELETE /customers/:id
 */
router.delete('/:id', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = CustomerIdSchema.parse(req.params);

    const customer = await prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      res.status(404).json({
        error: 'Customer not found',
      });
      return;
    }

    await prisma.customer.delete({
      where: { id },
    });

    res.status(200).json({
      message: 'Customer deleted successfully',
    });
  } catch (error) {
    handleError(error, res);
  }
});

/**
 * BULK DELETE: Delete multiple customers
 * POST /customers/bulk-delete
 */
router.post('/bulk-delete', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { ids } = z.object({
      ids: z.array(z.string().uuid('Invalid customer ID')).min(1, 'At least one ID is required'),
    }).parse(req.body);

    const result = await prisma.customer.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });

    res.status(200).json({
      message: 'Customers deleted successfully',
      deletedCount: result.count,
    });
  } catch (error) {
    handleError(error, res);
  }
});

export default router;
