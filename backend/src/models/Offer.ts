import { DataTypes, Model } from "sequelize"
import sequelizeConnection from "../conf/sequelize.connection.ts"

const sequelize = sequelizeConnection.getSequelize()

class Offer extends Model {
    declare id: number
    declare name: string
    declare code: string
    declare discountPercentage: number
    declare isUsed: boolean
}

Offer.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false,
            set(value: string) {
                this.setDataValue("name", typeof value === "string" ? value.trim() : value)
            },
            validate: {
                notEmpty: true,
                len: [1, 255]
            }
        },
        code: {
            type: DataTypes.CHAR(6),
            allowNull: false,
            unique: true,
            validate: {
                is: /^\d{6}$/
            }
        },
        discountPercentage: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                isInt: true,
                min: 1,
                max: 100
            }
        },
        isUsed: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false
        }
    },
    {
        sequelize,
        tableName: "offers",
        timestamps: false
    }
)

export { Offer }
