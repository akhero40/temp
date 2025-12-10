import path from 'path'
import express from 'express'
console.log(import.meta.url);
//console.log(import.meta.url);
    const __filename=new URL(import.meta.url).pathname;
    console.log(__filename);
    console.log(import.meta.filename);