import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    api: {
                        table: 'sys_ws_definition'
                        id: '1b9528a289c0468dbfa5be572d35efb2'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '1bb99f04479140bfa9860f62cad92090'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: 'e67eb00cd99845e5a23fda26502eb71e'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: '809835a8ea18407289b0273bcead7d0f'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '6efb60078ea9408a83e6591f813ddc63'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: '69cc8e65bbb1462eb08c774da6da60f2'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '551361d89d7d4c84866f14903f5ba536'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: 'e0f8b6f6a6494e1199af65a5edf92a30'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: 'ea8ddf8cee694d64bd4e3a5c6eb0c876'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '2748ef9f46b5483db38fd1ee51607f30'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '456e1ebce0c645d3a20d3d4bd45e940b'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '95da82fdd27546769adeb500894965b7'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: '84471aad447844fe8d9b3c4af74c1894'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '035d5dab164f4e09a063ea8780196b23'
                        key: {
                            name: 'x_snc_wf_incident_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '0d72d75b4d8243eeaec77b83f3240ee4'
                        key: {
                            name: 'x_snc_wf_incident_case'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0d93f084fff3481d90d15f63b77a7835'
                        key: {
                            name: 'x_snc_wf_incident_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '28aafa026ee546cb8f85085c60ce643b'
                        key: {
                            name: 'x_snc_wf_incident.operator'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2dcece3ce44c4f56943404819f7ca62b'
                        key: {
                            name: 'x_snc_wf_incident_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4d87ce78bac642998ce4f832824ba9c0'
                        key: {
                            sys_security_acl: '69cc8e65bbb1462eb08c774da6da60f2'
                            sys_user_role: {
                                id: '28aafa026ee546cb8f85085c60ce643b'
                                key: {
                                    name: 'x_snc_wf_incident.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '57f336d0ba80470aac10c9e978a59b38'
                        key: {
                            application_file: 'f5a9e1d9694c4bb4a97a49a7d1a45ce9'
                            source_artifact: '6b0e05dac51e44978370089522997a08'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '60610b72bc6a4804b76a23a9c2456d9d'
                        key: {
                            name: 'x_snc_wf_incident_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6823daad6b8c4474910647f61244b6e8'
                        key: {
                            name: 'x_snc_wf_incident_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '6b0e05dac51e44978370089522997a08'
                        key: {
                            name: 'x_snc_wf_incident_live.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7ff1869f17c04fb689be27fe26de5ecc'
                        key: {
                            sys_security_acl: '95da82fdd27546769adeb500894965b7'
                            sys_user_role: {
                                id: '28aafa026ee546cb8f85085c60ce643b'
                                key: {
                                    name: 'x_snc_wf_incident.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '835f98ac57a74df3a7e81817b0bb09ca'
                        key: {
                            name: 'x_snc_wf_incident_case'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '90018296d5d043f39d964e8333a5915a'
                        key: {
                            name: 'x_snc_wf_incident/bundle'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '95ec2ce1507245369b06217d6dee5a98'
                        key: {
                            endpoint: 'x_snc_wf_incident_live.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a4aba843ff4e4f90840563533673b2f6'
                        key: {
                            name: 'x_snc_wf_incident_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ae3c9d2b724b47ccbd01d81813d097b9'
                        key: {
                            name: 'x_snc_wf_incident_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b33cb96c326d4cca9709aa0efd8813a3'
                        key: {
                            name: 'x_snc_wf_incident_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b4f9f088ffe4461984f44e0eea4b2258'
                        key: {
                            name: 'x_snc_wf_incident_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b7c8934a9a2940e8a60187b9ebfae8e1'
                        key: {
                            application_file: '90018296d5d043f39d964e8333a5915a'
                            source_artifact: '6b0e05dac51e44978370089522997a08'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bcadd434663a4ade852e09c742db064a'
                        key: {
                            name: 'x_snc_wf_incident_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c02822d2bbca4cf09e0347a178c9f8e1'
                        key: {
                            application_file: '95ec2ce1507245369b06217d6dee5a98'
                            source_artifact: '6b0e05dac51e44978370089522997a08'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'cce2d96590224907b49d106a895499ef'
                        key: {
                            sys_security_acl: '2748ef9f46b5483db38fd1ee51607f30'
                            sys_user_role: {
                                id: '28aafa026ee546cb8f85085c60ce643b'
                                key: {
                                    name: 'x_snc_wf_incident.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'f5a9e1d9694c4bb4a97a49a7d1a45ce9'
                        key: {
                            name: 'x_snc_wf_incident/bundle.js.map'
                        }
                    },
                ]
            }
        }
    }
}
