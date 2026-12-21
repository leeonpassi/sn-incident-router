import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '4189f101bbfd4266866899c4ac0184a1'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: 'da848c6737c64d59a7ad47fffe53f2fd'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: '657bd73966214a15a6052c4e89b03240'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: '4db5787c5fcf412cbebf59e1cfd7b101'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: 'b672c6ac51684afa8e7fa88c51fd78e6'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: '28f24cb2b82348c685158cd35b8e4e18'
                    }
                    'no-delete': {
                        table: 'sys_security_acl'
                        id: 'ba4ef3bf2519477e942677d7cf13f899'
                    }
                    'no-edit': {
                        table: 'sys_security_acl'
                        id: '051d865935914702a2626363820d5973'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'c746a09d36864054817d6b68a8ff2046'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '08c67a1b15f448f0a1e0b35665027e87'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: '32195d284b2540e097c3ff35441f4034'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: 'b4910d1741e24e86921434dc421b96c7'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '02170b387d604ce8bbeb440052bfd814'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '04e20ddd6d2949c7b120fa85d361bb3e'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'trace_id'
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: '0747744deda84caebaa2a0e76412dab4'
                        key: {
                            rest_message: '657bd73966214a15a6052c4e89b03240'
                            function_name: 'submit'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1f7920c94080416c9a4153ddc7278f6c'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'symptom'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '276ef940469b438cb9061b54817532dd'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2d00be37b9d9418bb590153924bf7635'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'incident_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '3b704abeab444aaf91d141b18412c88a'
                        key: {
                            name: 'x_lab_handoff.requester'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '56d943ff8cc94e3eb252d1e598fbf0a7'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '64d7d19aada7445f8d66232d7337c8a2'
                        key: {
                            name: 'x_lab_handoff_request'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '66da746a750943fc8891e776481e4c7d'
                        key: {
                            sys_security_acl: 'c746a09d36864054817d6b68a8ff2046'
                            sys_user_role: {
                                id: '3b704abeab444aaf91d141b18412c88a'
                                key: {
                                    name: 'x_lab_handoff.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7731dd20df0344bbae1b775bfd46ba8a'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'trace_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '886207278e83408181ea3886ee64e1e8'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'symptom'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a8105bda36a74e79aad6ddbad0ab033f'
                        key: {
                            name: 'x_lab_handoff_request'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ba20ef968e5b452081b6b2ca6cc56487'
                        key: {
                            sys_security_acl: 'b4910d1741e24e86921434dc421b96c7'
                            sys_user_role: {
                                id: '3b704abeab444aaf91d141b18412c88a'
                                key: {
                                    name: 'x_lab_handoff.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c1bebfeb192d431b8912c0bf60dc18a2'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'incident_number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5a3ba1275b040a0a523178600322910'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ec1ba1a4172447f5a69f855976d0d5c8'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f39e3bb2c5c04e68a3c5a2f9ac2ee0e8'
                        key: {
                            name: 'x_lab_handoff_request'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
