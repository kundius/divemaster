import { MigrationInterface, QueryRunner } from 'typeorm'

export class OfferQuantity1795996800000 implements MigrationInterface {
  name = 'OfferQuantity1795996800000'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`offer\` ADD \`quantity\` int UNSIGNED NOT NULL DEFAULT '0'`
    )
    await queryRunner.query(`ALTER TABLE \`product\` DROP COLUMN \`inStock\``)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE \`product\` ADD \`inStock\` tinyint NOT NULL DEFAULT '1'`)
    await queryRunner.query(`ALTER TABLE \`offer\` DROP COLUMN \`quantity\``)
  }
}
