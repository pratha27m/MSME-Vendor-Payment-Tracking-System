import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1768629056957 implements MigrationInterface {
    name = 'InitSchema1768629056957'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`purchase_order_items\` (\`id\` int NOT NULL AUTO_INCREMENT, \`description\` varchar(255) NOT NULL, \`quantity\` int NOT NULL, \`unitPrice\` decimal(10,2) NOT NULL, \`purchaseOrderId\` int NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`payments\` (\`id\` int NOT NULL AUTO_INCREMENT, \`paymentReference\` varchar(255) NOT NULL, \`paymentDate\` datetime NOT NULL, \`amount\` decimal NOT NULL, \`paymentMethod\` enum ('CASH', 'CHEQUE', 'NEFT', 'RTGS', 'UPI') NOT NULL, \`deletedAt\` datetime(6) NULL, \`purchaseOrderId\` int NULL, UNIQUE INDEX \`IDX_609e73477743140ae29ae6de48\` (\`paymentReference\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`purchase_orders\` (\`id\` int NOT NULL AUTO_INCREMENT, \`poNumber\` varchar(255) NOT NULL, \`poDate\` datetime NOT NULL, \`dueDate\` datetime NOT NULL, \`totalAmount\` decimal NOT NULL, \`status\` enum ('DRAFT', 'APPROVED', 'PARTIALLY_PAID', 'FULLY_PAID') NOT NULL, \`deletedAt\` datetime(6) NULL, \`vendorId\` int NULL, UNIQUE INDEX \`IDX_2e0fc7a6605393a9bd691cdceb\` (\`poNumber\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`vendors\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(255) NOT NULL, \`email\` varchar(255) NOT NULL, \`contactPerson\` varchar(255) NULL, \`phone\` varchar(255) NULL, \`paymentTerms\` int NOT NULL, \`status\` enum ('ACTIVE', 'INACTIVE') NOT NULL, \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`deletedAt\` datetime(6) NULL, UNIQUE INDEX \`IDX_83065ec2a2c5052786c122e95b\` (\`name\`), UNIQUE INDEX \`IDX_3fe1343dbf2a7d9b7be1c27725\` (\`email\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`purchase_order_items\` ADD CONSTRAINT \`FK_1de7eb246940b05765d2c99a7ec\` FOREIGN KEY (\`purchaseOrderId\`) REFERENCES \`purchase_orders\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`payments\` ADD CONSTRAINT \`FK_1172c7c66fdfd1234e4c29f5eff\` FOREIGN KEY (\`purchaseOrderId\`) REFERENCES \`purchase_orders\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`purchase_orders\` ADD CONSTRAINT \`FK_e04bec5cd5b302470c3ae474e1c\` FOREIGN KEY (\`vendorId\`) REFERENCES \`vendors\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`purchase_orders\` DROP FOREIGN KEY \`FK_e04bec5cd5b302470c3ae474e1c\``);
        await queryRunner.query(`ALTER TABLE \`payments\` DROP FOREIGN KEY \`FK_1172c7c66fdfd1234e4c29f5eff\``);
        await queryRunner.query(`ALTER TABLE \`purchase_order_items\` DROP FOREIGN KEY \`FK_1de7eb246940b05765d2c99a7ec\``);
        await queryRunner.query(`DROP INDEX \`IDX_3fe1343dbf2a7d9b7be1c27725\` ON \`vendors\``);
        await queryRunner.query(`DROP INDEX \`IDX_83065ec2a2c5052786c122e95b\` ON \`vendors\``);
        await queryRunner.query(`DROP TABLE \`vendors\``);
        await queryRunner.query(`DROP INDEX \`IDX_2e0fc7a6605393a9bd691cdceb\` ON \`purchase_orders\``);
        await queryRunner.query(`DROP TABLE \`purchase_orders\``);
        await queryRunner.query(`DROP INDEX \`IDX_609e73477743140ae29ae6de48\` ON \`payments\``);
        await queryRunner.query(`DROP TABLE \`payments\``);
        await queryRunner.query(`DROP TABLE \`purchase_order_items\``);
    }

}
