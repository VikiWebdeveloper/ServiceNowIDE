import "@servicenow/sdk/global";

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                        "cs0": {
                            "table": "sys_script_client",
                            "id": "b410d61a6d094ecea6a90eafacff4006"
                        },
                        "src_server_script_js": {
                            "table": "sys_module",
                            "id": "21777a41d77148078821d6da45ee7d6a"
                        },
                        "br0": {
                            "table": "sys_script",
                            "id": "c279659f22f2444d9a49854783f72533"
                        },
                        "package_json": {
                            "table": "sys_module",
                            "id": "5c6212db87d4474096d82a9c5d50a0ca"
                        }
                    };
            }
        }
    }
}
