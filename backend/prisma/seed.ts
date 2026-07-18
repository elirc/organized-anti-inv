import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Hash passwords
  const passwordHash = await bcrypt.hash('password123', 10);

  // 1. Create Users
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      firstName: 'System',
      lastName: 'Admin',
      passwordHash,
      role: Role.SYSTEM_ADMIN,
    },
  });

  const inventoryManager = await prisma.user.upsert({
    where: { email: 'inv_manager@example.com' },
    update: {},
    create: {
      email: 'inv_manager@example.com',
      firstName: 'Inventory',
      lastName: 'Manager',
      passwordHash,
      role: Role.INVENTORY_MANAGER,
    },
  });

  const purchasingManager = await prisma.user.upsert({
    where: { email: 'purchasing@example.com' },
    update: {},
    create: {
      email: 'purchasing@example.com',
      firstName: 'Purchasing',
      lastName: 'Manager',
      passwordHash,
      role: Role.PURCHASING_MANAGER,
    },
  });

  const warehouseStaff = await prisma.user.upsert({
    where: { email: 'staff@example.com' },
    update: {},
    create: {
      email: 'staff@example.com',
      firstName: 'Warehouse',
      lastName: 'Staff',
      passwordHash,
      role: Role.WAREHOUSE_STAFF,
    },
  });

  const financeViewer = await prisma.user.upsert({
    where: { email: 'finance@example.com' },
    update: {},
    create: {
      email: 'finance@example.com',
      firstName: 'Finance',
      lastName: 'Viewer',
      passwordHash,
      role: Role.FINANCE_VIEWER,
    },
  });

  const readOnly = await prisma.user.upsert({
    where: { email: 'readonly@example.com' },
    update: {},
    create: {
      email: 'readonly@example.com',
      firstName: 'Read',
      lastName: 'Only',
      passwordHash,
      role: Role.READ_ONLY,
    },
  });

  console.log('Users seeded.');

  // 2. Create Warehouses
  const madison = await prisma.warehouse.upsert({
    where: { code: 'MAD-MAIN' },
    update: {},
    create: {
      name: 'Madison Main',
      code: 'MAD-MAIN',
      address: '123 Madison St, Madison, WI',
    },
  });

  const chicago = await prisma.warehouse.upsert({
    where: { code: 'CHI-OVER' },
    update: {},
    create: {
      name: 'Chicago Overflow',
      code: 'CHI-OVER',
      address: '456 Chicago Ave, Chicago, IL',
    },
  });

  const milwaukee = await prisma.warehouse.upsert({
    where: { code: 'MIL-RET' },
    update: {},
    create: {
      name: 'Milwaukee Retail',
      code: 'MIL-RET',
      address: '789 Milwaukee Blvd, Milwaukee, WI',
    },
  });

  console.log('Warehouses seeded.');

  // 3. Create Vendors
  const acme = await prisma.vendor.create({
    data: {
      name: 'Acme Supply Co.',
      contactName: 'Wile E. Coyote',
      email: 'sales@acmesupply.com',
    },
  });

  const midwest = await prisma.vendor.create({
    data: {
      name: 'Midwest Industrial Goods',
      contactName: 'John Deere',
      email: 'orders@midwestindustrial.com',
    },
  });

  const globalOffice = await prisma.vendor.create({
    data: {
      name: 'Global Office Parts',
      contactName: 'Jane Smith',
      email: 'jane@globaloffice.com',
    },
  });

  console.log('Vendors seeded.');

  // 4. Create Products
  const charger = await prisma.product.upsert({
    where: { sku: 'USB-C-65W' },
    update: {},
    create: {
      sku: 'USB-C-65W',
      name: 'USB-C Charger',
      description: '65W Fast Charger',
      unitOfMeasure: 'EA',
      reorderPoint: 50,
      reorderQuantity: 200,
    },
  });

  const laptopStand = await prisma.product.upsert({
    where: { sku: 'STAND-ALU' },
    update: {},
    create: {
      sku: 'STAND-ALU',
      name: 'Laptop Stand',
      description: 'Aluminum Laptop Stand',
      unitOfMeasure: 'EA',
      reorderPoint: 20,
      reorderQuantity: 100,
    },
  });

  const mouse = await prisma.product.upsert({
    where: { sku: 'MOUSE-WL' },
    update: {},
    create: {
      sku: 'MOUSE-WL',
      name: 'Wireless Mouse',
      description: 'Ergonomic Wireless Mouse',
      unitOfMeasure: 'EA',
      reorderPoint: 30,
      reorderQuantity: 150,
    },
  });

  const chair = await prisma.product.upsert({
    where: { sku: 'CHAIR-ERG' },
    update: {},
    create: {
      sku: 'CHAIR-ERG',
      name: 'Office Chair',
      description: 'Ergonomic Office Chair',
      unitOfMeasure: 'EA',
      reorderPoint: 10,
      reorderQuantity: 50,
    },
  });

  const hdmi = await prisma.product.upsert({
    where: { sku: 'CBL-HDMI-6FT' },
    update: {},
    create: {
      sku: 'CBL-HDMI-6FT',
      name: 'HDMI Cable',
      description: '6ft HDMI 2.1 Cable',
      unitOfMeasure: 'EA',
      reorderPoint: 100,
      reorderQuantity: 500,
    },
  });

  console.log('Products seeded.');

  // 5. Create Inventory Levels
  const madisonCharger = await prisma.inventoryLevel.upsert({
    where: {
      productId_warehouseId: { productId: charger.id, warehouseId: madison.id },
    },
    update: {},
    create: {
      productId: charger.id,
      warehouseId: madison.id,
      quantityOnHand: 42,
    },
  });

  // More inventory
  await prisma.inventoryLevel.upsert({
    where: { productId_warehouseId: { productId: laptopStand.id, warehouseId: chicago.id } },
    update: {},
    create: { productId: laptopStand.id, warehouseId: chicago.id, quantityOnHand: 85 },
  });

  await prisma.inventoryLevel.upsert({
    where: { productId_warehouseId: { productId: mouse.id, warehouseId: milwaukee.id } },
    update: {},
    create: { productId: mouse.id, warehouseId: milwaukee.id, quantityOnHand: 15 }, // Low stock!
  });

  console.log('Inventory seeded.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
