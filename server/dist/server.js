"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
var config_1 = __importDefault(require("./config"));
var app_1 = require("./app");
var port = parseInt(config_1.default.port);
var app = new app_1.Application(port);
app.start();
