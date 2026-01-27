import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

const categories = [
  { id: "limpeza", name: "Limpeza Residencial", slug: "limpeza-residencial", icon: "home", description: "Limpeza completa de apartamentos e casas", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800" },
  { id: "eletrica", name: "Elétrica", slug: "eletrica", icon: "zap", description: "Instalações e reparos elétricos", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800" },
  { id: "encanamento", name: "Encanamento", slug: "encanamento", icon: "droplets", description: "Reparos hidráulicos e desentupimentos", image: "https://images.unsplash.com/photo-1505798577917-a651a58629aa?w=800" },
  { id: "reparos", name: "Reparos Gerais", slug: "reparos-gerais", icon: "wrench", description: "Reparos gerais e manutenção", image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800" },
  { id: "pintura", name: "Pintura", slug: "pintura", icon: "brush", description: "Pintura residencial e comercial", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800" },
  { id: "mudanca", name: "Mudanças", slug: "mudancas", icon: "truck", description: "Serviços de mudança e transporte", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800" },
  { id: "jardinagem", name: "Jardinagem", slug: "jardinagem", icon: "leaf", description: "Manutenção de jardins", image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800" },
  { id: "pets", name: "Pet Care", slug: "pet-care", icon: "heart", description: "Cuidados para animais de estimação", image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800" },
];

const adminPassword = bcrypt.hashSync("admin123", 10);
const vendorPassword = bcrypt.hashSync("vendor123", 10);
const clientPassword = bcrypt.hashSync("client123", 10);

async function main() {
  console.log("🌱 Iniciando seed...");

  // Criar categorias
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { id: cat.id },
      update: cat,
      create: cat,
    });
  }
  console.log("✅ Categorias criadas");

  // Criar admin
  await prisma.user.upsert({
    where: { email: "admin@servicemarket.com" },
    update: {},
    create: {
      id: "admin1",
      name: "Administrador",
      email: "admin@servicemarket.com",
      password: adminPassword,
      role: "admin",
      verified: true,
      isActive: true,
      bio: "Administrador do sistema",
    },
  });
  console.log("✅ Admin criado (admin@servicemarket.com / admin123)");

  // Criar prestadores
  const vendors = [
    { id: "v1", name: "Maria Santos", email: "maria@email.com", bio: "Especialista em limpeza com 8 anos de experiência" },
    { id: "v2", name: "José Carlos", email: "jose@email.com", bio: "Eletricista certificado com mais de 10 anos" },
    { id: "v3", name: "Ricardo Oliveira", email: "ricardo@email.com", bio: "Especialista em hidráulica" },
    { id: "v4", name: "Carlos Eduardo", email: "carlos@email.com", bio: "Pintor profissional especializado" },
  ];

  for (const v of vendors) {
    const user = await prisma.user.upsert({
      where: { email: v.email },
      update: {},
      create: {
        id: v.id,
        name: v.name,
        email: v.email,
        password: vendorPassword,
        role: "provider",
        verified: true,
        isActive: true,
        bio: v.bio,
        avatar: `https://randomuser.me/api/portraits/${v.id.startsWith("v") ? "women" : "men"}/${parseInt(v.id.slice(1)) + 10}.jpg`,
        location: "São Paulo, SP",
      },
    });

    // Criar wallet para vendors
    await prisma.wallet.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id, balance: Math.random() * 5000, totalEarned: Math.random() * 10000 },
    });

    // Criar serviços para vendors
    const services = [
      { title: "Limpeza Residencial Completa", price: 150, category: "limpeza" },
      { title: "Instalação Elétrica Completa", price: 180, category: "eletrica" },
      { title: "Reparo Hidráulico", price: 120, category: "encanamento" },
      { title: "Pintura de Parede", price: 200, category: "pintura" },
    ];

    const service = services[parseInt(v.id.slice(1)) - 1];
    if (service) {
      await prisma.service.upsert({
        where: { slug: service.title.toLowerCase().replace(/\s+/g, "-") },
        update: {},
        create: {
          title: service.title,
          slug: service.title.toLowerCase().replace(/\s+/g, "-"),
          description: `Serviço profissional de ${service.title.toLowerCase()}`,
          longDescription: `Descrição detalhada do serviço de ${service.title.toLowerCase()}`,
          categoryId: service.category,
          vendorId: user.id,
          thumbnail: `https://images.unsplash.com/photo-${["1581578731548-c64695cc6952", "1621905251189-08b45d6a269e", "1505798577917-a651a58629aa", "1562259949-e8e7689d7828"][parseInt(v.id.slice(1)) - 1]}?w=800`,
          price: service.price,
          deliveryTime: Math.floor(Math.random() * 5) + 1,
          rating: 4 + Math.random(),
          reviewCount: Math.floor(Math.random() * 100),
          salesCount: Math.floor(Math.random() * 200),
          status: "active",
        },
      });
    }
  }
  console.log("✅ Prestadores e serviços criados");

  // Criar cliente
  await prisma.user.upsert({
    where: { email: "cliente@email.com" },
    update: {},
    create: {
      id: "c1",
      name: "João Silva",
      email: "cliente@email.com",
      password: clientPassword,
      role: "client",
      verified: false,
      isActive: true,
      avatar: "https://randomuser.me/api/portraits/men/44.jpg",
      location: "São Paulo, SP",
    },
  });
  console.log("✅ Cliente criado (cliente@email.com / client123)");

  // Criar cupom
  await prisma.coupon.upsert({
    where: { code: "PRIMEIRO10" },
    update: {},
    create: {
      code: "PRIMEIRO10",
      discount: 10,
      discountType: "percent",
      usageLimit: 100,
      isActive: true,
    },
  });
  console.log("✅ Cupom PRIMEIRO10 criado");

  // Criar configurações
  const settings = [
    { key: "site_name", value: "ServiceMarket Pro" },
    { key: "site_description", value: "Marketplace de serviços sob demanda" },
    { key: "commission_rate", value: "10" },
    { key: "contact_email", value: "contato@servicemarket.com" },
    { key: "currency", value: "BRL" },
  ];

  for (const s of settings) {
    await prisma.setting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }
  console.log("✅ Configurações criadas");

  console.log("🎉 Seed completado com sucesso!");
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
