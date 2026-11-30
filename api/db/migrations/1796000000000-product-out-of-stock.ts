import { MigrationInterface, QueryRunner } from 'typeorm'

export class ProductOutOfStock1796000000000 implements MigrationInterface {
  name = 'ProductOutOfStock1796000000000'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`product\` ADD \`outOfStock\` tinyint NOT NULL DEFAULT '0'`
    )
    await queryRunner.query(`
      UPDATE \`product\` p
      SET p.\`outOfStock\` = (
        EXISTS (SELECT 1 FROM \`offer\` o WHERE o.\`productId\` = p.\`id\`)
        AND NOT EXISTS (
          SELECT 1 FROM \`offer\` o WHERE o.\`productId\` = p.\`id\` AND o.\`quantity\` > 0
        )
      )
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE \`product\` DROP COLUMN \`outOfStock\``)
  }
}
