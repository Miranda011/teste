
    db.run(sql, [nome, cpf, dataNascimento, valor, pagamento], function(err) {
        if (err) {

        }

        
        res.status(200).json({
            message: 'Doação registrada com sucesso!',
            id: this.lastID 
        });
    });