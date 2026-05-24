import 'reflect-metadata'
import * as dotenv from 'dotenv'
import { DataSource } from 'typeorm'
import * as bcrypt from 'bcrypt'
import { dataSourceOptions } from '../../config/typeorm.config'
import { User, UserRole } from '../entities/user.entity'
import { WorkType } from '../entities/work-type.entity'
import { Unit } from '../entities/unit.entity'
import { Foreman } from '../entities/foreman.entity'

dotenv.config()

const WORK_TYPES = [
  'Кладка перегородок',
  'Монтаж опалубки',
  'Заливка бетона',
  'Армирование конструкций',
  'Монтаж кровли',
  'Штукатурные работы',
  'Устройство стяжки',
  'Монтаж оконных блоков',
  'Монтаж дверных блоков',
  'Электромонтажные работы',
  'Сантехнические работы',
  'Монтаж вентиляции',
  'Отделочные работы',
  'Земляные работы',
  'Свайные работы',
]

const UNITS = ['м²', 'м³', 'пог.м', 'шт', 'т', 'кг', 'л.с.', 'м']

const FOREMEN = [
  'Иванов Иван Иванович',
  'Петров Пётр Петрович',
  'Сидоров Сидор Сидорович',
  'Козлов Александр Николаевич',
  'Новиков Дмитрий Сергеевич',
]

async function seed(): Promise<void> {
  const dataSource = new DataSource({
    ...dataSourceOptions,
    migrations: [],
  })

  await dataSource.initialize()
  console.log('🌱 Starting seed...')

  const userRepo = dataSource.getRepository(User)
  const workTypeRepo = dataSource.getRepository(WorkType)
  const unitRepo = dataSource.getRepository(Unit)
  const foremanRepo = dataSource.getRepository(Foreman)

  // Users
  for (const { email, password, fullName, role } of [
    { email: 'admin@journal.dev', password: 'admin123', fullName: 'Администратор', role: UserRole.ADMIN },
    { email: 'user@journal.dev', password: 'user1234', fullName: 'Тестовый пользователь', role: UserRole.USER },
  ]) {
    const exists = await userRepo.findOne({ where: { email } })
    if (!exists) {
      await userRepo.save(userRepo.create({ email, passwordHash: await bcrypt.hash(password, 10), fullName, role }))
      console.log(`✅ User created: ${email}`)
    }
  }

  // Work types
  for (const name of WORK_TYPES) {
    const exists = await workTypeRepo.findOne({ where: { name } })
    if (!exists) await workTypeRepo.save(workTypeRepo.create({ name }))
  }
  console.log(`✅ Work types: ${WORK_TYPES.length}`)

  // Units
  for (const name of UNITS) {
    const exists = await unitRepo.findOne({ where: { name } })
    if (!exists) await unitRepo.save(unitRepo.create({ name }))
  }
  console.log(`✅ Units: ${UNITS.length}`)

  // Foremen
  for (const fullName of FOREMEN) {
    const exists = await foremanRepo.findOne({ where: { fullName } })
    if (!exists) await foremanRepo.save(foremanRepo.create({ fullName }))
  }
  console.log(`✅ Foremen: ${FOREMEN.length}`)

  await dataSource.destroy()
  console.log('🏁 Seed complete')
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
