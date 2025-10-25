package com.diosads.my_hybrid.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class WebController {

    @RequestMapping(value = {"/", "/login", "/dashboard", "/profile"})
    public String index() {
        return "forward:/index.html";
    }
}
