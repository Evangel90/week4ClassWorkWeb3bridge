import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

require("dotenv").config();

const {PRIVATE_KEY } = process.env

const config: HardhatUserConfig = {
  solidity: "0.8.30",
  networks: {
    arc: {
      url: `https://rpc.testnet.arc.network`,
      accounts: [`0x${PRIVATE_KEY}`],
    },
    lisk_sepolia: {
      url: `https://rpc.sepolia-api.lisk.com`,
      accounts: [`0x${PRIVATE_KEY}`],
    },
    celo:{
      url:`https://forno.celo-sepolia.celo-testnet.org`,
      accounts: [`0x${PRIVATE_KEY}`],
    }
  },
};

export default config;

//arc address: 0x7287E0258BDFfa4A07aEa39025bA5183F9205969
//lisk sepolia address:  0x75AfcD4ab7D51C3E29C9C637C5F5A58CE4d6d3DD
//celo sepolia address: 0x7287E0258BDFfa4A07aEa39025bA5183F9205969
